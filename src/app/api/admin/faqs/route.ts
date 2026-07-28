/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { connectToDatabase } from "@/lib/mongodb";
import { FaqEntity } from "@/types/faq";

const faqsFilePath = path.join(process.cwd(), "src/data/faqs.json");

function readLocalFaqs(): FaqEntity[] {
  try {
    if (fs.existsSync(faqsFilePath)) {
      const data = fs.readFileSync(faqsFilePath, "utf8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading local faqs.json:", err);
  }
  return [];
}

function saveLocalFaqs(faqs: FaqEntity[]): boolean {
  try {
    fs.writeFileSync(faqsFilePath, JSON.stringify(faqs, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("Error saving local faqs.json:", err);
    return false;
  }
}

async function getAllFaqs(): Promise<FaqEntity[]> {
  try {
    const { db } = await connectToDatabase();
    const docs = await db.collection("faqs_v2").find({}).toArray();
    if (docs && docs.length > 0) {
      return docs.map(({ _id, ...rest }) => rest as FaqEntity);
    }
  } catch {
    // Fall back to local file
  }
  return readLocalFaqs();
}

async function saveAllFaqs(faqs: FaqEntity[]): Promise<boolean> {
  let dbSaved = false;
  try {
    const { db } = await connectToDatabase();
    await db.collection("faqs_v2").deleteMany({});
    if (faqs.length > 0) {
      await db.collection("faqs_v2").insertMany(faqs);
    }
    dbSaved = true;
  } catch {
    // DB save failed, write local file
  }
  const fileSaved = saveLocalFaqs(faqs);
  return dbSaved || fileSaved;
}

// ----------------------------------------------------
// GET /api/admin/faqs
// Parameters: search, serviceSlug, status, sort, page, limit, includeDeleted
// ----------------------------------------------------
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = (searchParams.get("search") || "").trim().toLowerCase();
    const serviceSlug = (searchParams.get("serviceSlug") || searchParams.get("serviceId") || "").trim().toLowerCase();
    const status = (searchParams.get("status") || "all").trim().toLowerCase();
    const sort = (searchParams.get("sort") || "displayOrder").trim().toLowerCase();
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const includeDeleted = searchParams.get("includeDeleted") === "true";
    const exportFormat = searchParams.get("export");

    let faqs = await getAllFaqs();

    // Export requested: return CSV or JSON
    if (exportFormat === "csv") {
      const headers = "id,serviceSlug,question,status,displayOrder,isFeatured,updatedAt\n";
      const rows = faqs
        .filter((f) => !f.isDeleted)
        .map(
          (f) =>
            `"${f.id}","${f.serviceSlug}","${f.question.replace(/"/g, '""')}","${f.status}",${f.displayOrder},${f.isFeatured},"${f.updatedAt}"`
        )
        .join("\n");

      return new Response(headers + rows, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": 'attachment; filename="faqs-export.csv"',
        },
      });
    }

    // Filter soft deleted
    if (!includeDeleted) {
      faqs = faqs.filter((f) => !f.isDeleted);
    } else {
      faqs = faqs.filter((f) => f.isDeleted);
    }

    // Filter by Service
    if (serviceSlug && serviceSlug !== "all") {
      faqs = faqs.filter(
        (f) =>
          (f.serviceSlug || "").toLowerCase() === serviceSlug ||
          (f.serviceId || "").toLowerCase() === serviceSlug
      );
    }

    // Filter by Status
    if (status && status !== "all") {
      faqs = faqs.filter((f) => (f.status || "published").toLowerCase() === status);
    }

    // Search query
    if (search) {
      faqs = faqs.filter(
        (f) =>
          f.question.toLowerCase().includes(search) ||
          f.answer.toLowerCase().includes(search) ||
          (f.seoKeywords || []).some((k) => k.toLowerCase().includes(search))
      );
    }

    // Sort
    if (sort === "latest") {
      faqs.sort((a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime());
    } else if (sort === "question") {
      faqs.sort((a, b) => a.question.localeCompare(b.question));
    } else {
      // Default: displayOrder
      faqs.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    }

    // Server-side Pagination
    const total = faqs.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginatedFaqs = faqs.slice(startIndex, startIndex + limit);

    return NextResponse.json({
      success: true,
      data: paginatedFaqs,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    });
  } catch (err: any) {
    console.error("GET /api/admin/faqs error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to fetch admin FAQs" },
      { status: 500 }
    );
  }
}

// ----------------------------------------------------
// POST /api/admin/faqs
// Actions supported: create, duplicate, reorder, bulk_status, import, restore_revision
// ----------------------------------------------------
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action = "create" } = body;
    let allFaqs = await getAllFaqs();
    const now = new Date().toISOString();

    if (action === "create") {
      const {
        serviceSlug,
        serviceId,
        question,
        answer,
        displayOrder,
        status = "draft",
        isFeatured = false,
        seoKeywords = [],
        scheduledAt = null,
        userRole = "super_admin",
        updatedBy = "Super Admin",
      } = body;

      // VALIDATION
      if (userRole === "viewer") {
        return NextResponse.json(
          { success: false, error: "Unauthorized: Viewers cannot create FAQs" },
          { status: 403 }
        );
      }

      if (!question || typeof question !== "string" || !question.trim()) {
        return NextResponse.json(
          { success: false, error: "Validation Error: Question is required" },
          { status: 400 }
        );
      }

      if (question.trim().length > 200) {
        return NextResponse.json(
          { success: false, error: "Validation Error: Question cannot exceed 200 characters" },
          { status: 400 }
        );
      }

      if (!answer || typeof answer !== "string" || !answer.trim()) {
        return NextResponse.json(
          { success: false, error: "Validation Error: Answer is required" },
          { status: 400 }
        );
      }

      const targetService = (serviceSlug || serviceId || "cold-storage").trim().toLowerCase();

      // Check for duplicate question within the same service
      const isDuplicate = allFaqs.some(
        (f) =>
          !f.isDeleted &&
          (f.serviceSlug || f.serviceId || "").toLowerCase() === targetService &&
          f.question.trim().toLowerCase() === question.trim().toLowerCase()
      );

      if (isDuplicate) {
        return NextResponse.json(
          {
            success: false,
            error: `Validation Error: Duplicate question already exists for service "${targetService}"`,
          },
          { status: 400 }
        );
      }

      const newId = `faq-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

      // Calculate display order if not provided
      let nextOrder = parseInt(displayOrder, 10);
      if (isNaN(nextOrder)) {
        const serviceItems = allFaqs.filter(
          (f) => (f.serviceSlug || f.serviceId || "").toLowerCase() === targetService
        );
        nextOrder = serviceItems.length + 1;
      }

      const newFaq: FaqEntity = {
        id: newId,
        serviceId: targetService,
        serviceSlug: targetService,
        question: question.trim(),
        answer: answer.trim(),
        displayOrder: nextOrder,
        status: status === "published" ? "published" : "draft",
        isFeatured: Boolean(isFeatured),
        isDeleted: false,
        seoKeywords: Array.isArray(seoKeywords) ? seoKeywords : [],
        scheduledAt: scheduledAt || null,
        revisions: [
          {
            revisionId: `rev-${Date.now()}`,
            question: question.trim(),
            answer: answer.trim(),
            updatedAt: now,
            updatedBy,
          },
        ],
        createdAt: now,
        updatedAt: now,
        createdBy: updatedBy,
        updatedBy,
      };

      allFaqs.push(newFaq);
      await saveAllFaqs(allFaqs);

      return NextResponse.json({ success: true, data: newFaq });
    }

    if (action === "duplicate") {
      const { id, userRole = "super_admin" } = body;
      if (userRole === "viewer") {
        return NextResponse.json(
          { success: false, error: "Unauthorized: Viewers cannot duplicate FAQs" },
          { status: 403 }
        );
      }

      const original = allFaqs.find((f) => f.id === id);
      if (!original) {
        return NextResponse.json(
          { success: false, error: "Original FAQ not found" },
          { status: 404 }
        );
      }

      const newId = `faq-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const duplicatedQuestion = `${original.question} (Copy)`;

      const duplicatedFaq: FaqEntity = {
        ...original,
        id: newId,
        question: duplicatedQuestion,
        status: "draft",
        displayOrder: (original.displayOrder || 1) + 1,
        createdAt: now,
        updatedAt: now,
        revisions: [
          {
            revisionId: `rev-${Date.now()}`,
            question: duplicatedQuestion,
            answer: original.answer,
            updatedAt: now,
            updatedBy: "Super Admin",
          },
        ],
      };

      allFaqs.push(duplicatedFaq);
      await saveAllFaqs(allFaqs);

      return NextResponse.json({ success: true, data: duplicatedFaq });
    }

    if (action === "reorder") {
      const { orders = [], userRole = "super_admin" } = body;
      if (userRole === "viewer") {
        return NextResponse.json(
          { success: false, error: "Unauthorized: Viewers cannot reorder FAQs" },
          { status: 403 }
        );
      }

      const orderMap = new Map<string, number>(
        orders.map((o: { id: string; displayOrder: number }) => [o.id, o.displayOrder])
      );

      allFaqs = allFaqs.map((f) => {
        if (orderMap.has(f.id)) {
          return {
            ...f,
            displayOrder: orderMap.get(f.id)!,
            updatedAt: now,
          };
        }
        return f;
      });

      await saveAllFaqs(allFaqs);
      return NextResponse.json({ success: true, message: "Display orders updated" });
    }

    if (action === "bulk_status") {
      const { ids = [], targetStatus, userRole = "super_admin" } = body;
      if (userRole === "viewer") {
        return NextResponse.json(
          { success: false, error: "Unauthorized: Viewers cannot bulk update FAQs" },
          { status: 403 }
        );
      }

      const idSet = new Set(ids);
      allFaqs = allFaqs.map((f) => {
        if (idSet.has(f.id)) {
          if (targetStatus === "delete") {
            return { ...f, isDeleted: true, updatedAt: now };
          }
          if (targetStatus === "restore") {
            return { ...f, isDeleted: false, updatedAt: now };
          }
          return { ...f, status: targetStatus, updatedAt: now };
        }
        return f;
      });

      await saveAllFaqs(allFaqs);
      return NextResponse.json({ success: true, message: `Bulk action "${targetStatus}" applied to ${ids.length} items` });
    }

    if (action === "import") {
      const { items = [], userRole = "super_admin" } = body;
      if (userRole === "viewer") {
        return NextResponse.json(
          { success: false, error: "Unauthorized: Viewers cannot import FAQs" },
          { status: 403 }
        );
      }

      let importedCount = 0;
      items.forEach((item: any) => {
        if (item.question && item.answer) {
          const newId = `faq-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
          allFaqs.push({
            id: newId,
            serviceId: item.serviceSlug || item.serviceId || "cold-storage",
            serviceSlug: item.serviceSlug || item.serviceId || "cold-storage",
            question: String(item.question).substring(0, 200),
            answer: String(item.answer),
            displayOrder: parseInt(item.displayOrder, 10) || allFaqs.length + 1,
            status: item.status === "published" ? "published" : "draft",
            isFeatured: Boolean(item.isFeatured),
            isDeleted: false,
            createdAt: now,
            updatedAt: now,
            createdBy: "CSV Import",
            updatedBy: "CSV Import",
          });
          importedCount++;
        }
      });

      await saveAllFaqs(allFaqs);
      return NextResponse.json({ success: true, importedCount });
    }

    if (action === "restore_revision") {
      const { id, revisionId, userRole = "super_admin" } = body;
      if (userRole === "viewer") {
        return NextResponse.json(
          { success: false, error: "Unauthorized: Viewers cannot restore revisions" },
          { status: 403 }
        );
      }

      const target = allFaqs.find((f) => f.id === id);
      if (!target || !target.revisions) {
        return NextResponse.json({ success: false, error: "FAQ or revision history not found" }, { status: 404 });
      }

      const rev = target.revisions.find((r) => r.revisionId === revisionId);
      if (!rev) {
        return NextResponse.json({ success: false, error: "Target revision not found" }, { status: 404 });
      }

      target.question = rev.question;
      target.answer = rev.answer;
      target.updatedAt = now;
      target.updatedBy = "Restored Revision";

      await saveAllFaqs(allFaqs);
      return NextResponse.json({ success: true, data: target });
    }

    return NextResponse.json({ success: false, error: "Unknown action" }, { status: 400 });
  } catch (err: any) {
    console.error("POST /api/admin/faqs error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to process FAQ request" },
      { status: 500 }
    );
  }
}

// ----------------------------------------------------
// PUT /api/admin/faqs
// Update FAQ by ID with revision tracking
// ----------------------------------------------------
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const {
      id,
      serviceSlug,
      serviceId,
      question,
      answer,
      displayOrder,
      status,
      isFeatured,
      seoKeywords,
      scheduledAt,
      userRole = "super_admin",
      updatedBy = "Super Admin",
    } = body;

    if (userRole === "viewer") {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Viewers cannot edit FAQs" },
        { status: 403 }
      );
    }

    if (!id) {
      return NextResponse.json({ success: false, error: "FAQ ID is required for updates" }, { status: 400 });
    }

    if (!question || typeof question !== "string" || !question.trim()) {
      return NextResponse.json({ success: false, error: "Validation Error: Question is required" }, { status: 400 });
    }

    if (question.trim().length > 200) {
      return NextResponse.json({ success: false, error: "Validation Error: Question cannot exceed 200 characters" }, { status: 400 });
    }

    if (!answer || typeof answer !== "string" || !answer.trim()) {
      return NextResponse.json({ success: false, error: "Validation Error: Answer is required" }, { status: 400 });
    }

    const allFaqs = await getAllFaqs();
    const index = allFaqs.findIndex((f) => f.id === id);

    if (index === -1) {
      return NextResponse.json({ success: false, error: "FAQ not found" }, { status: 404 });
    }

    const existing = allFaqs[index];
    const targetService = (serviceSlug || serviceId || existing.serviceSlug || existing.serviceId || "cold-storage").trim().toLowerCase();

    // Check duplicate question in same service (excluding current item)
    const isDuplicate = allFaqs.some(
      (f) =>
        f.id !== id &&
        !f.isDeleted &&
        (f.serviceSlug || f.serviceId || "").toLowerCase() === targetService &&
        f.question.trim().toLowerCase() === question.trim().toLowerCase()
    );

    if (isDuplicate) {
      return NextResponse.json(
        {
          success: false,
          error: `Validation Error: Duplicate question already exists for service "${targetService}"`,
        },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();

    // Record revision if question or answer changed
    const currentRevisions = existing.revisions || [];
    if (existing.question !== question.trim() || existing.answer !== answer.trim()) {
      currentRevisions.unshift({
        revisionId: `rev-${Date.now()}`,
        question: existing.question,
        answer: existing.answer,
        updatedAt: existing.updatedAt || now,
        updatedBy: existing.updatedBy || "Previous Version",
      });
    }

    const updatedFaq: FaqEntity = {
      ...existing,
      serviceId: targetService,
      serviceSlug: targetService,
      question: question.trim(),
      answer: answer.trim(),
      displayOrder: parseInt(displayOrder, 10) || existing.displayOrder,
      status: status === "published" ? "published" : "draft",
      isFeatured: isFeatured !== undefined ? Boolean(isFeatured) : existing.isFeatured,
      seoKeywords: Array.isArray(seoKeywords) ? seoKeywords : existing.seoKeywords,
      scheduledAt: scheduledAt !== undefined ? scheduledAt : existing.scheduledAt,
      revisions: currentRevisions.slice(0, 10), // Keep max 10 revisions
      updatedAt: now,
      updatedBy,
    };

    allFaqs[index] = updatedFaq;
    await saveAllFaqs(allFaqs);

    return NextResponse.json({ success: true, data: updatedFaq });
  } catch (err: any) {
    console.error("PUT /api/admin/faqs error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to update FAQ" },
      { status: 500 }
    );
  }
}

// ----------------------------------------------------
// DELETE /api/admin/faqs
// Parameters: id, hard (boolean flag for permanent delete)
// ----------------------------------------------------
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const hard = searchParams.get("hard") === "true";
    const userRole = searchParams.get("userRole") || "super_admin";

    if (userRole === "viewer") {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Viewers cannot delete FAQs" },
        { status: 403 }
      );
    }

    if (!id) {
      return NextResponse.json({ success: false, error: "FAQ ID parameter is required" }, { status: 400 });
    }

    let allFaqs = await getAllFaqs();
    const now = new Date().toISOString();

    if (hard) {
      // Hard delete (permanent removal)
      allFaqs = allFaqs.filter((f) => f.id !== id);
    } else {
      // Soft delete
      allFaqs = allFaqs.map((f) => (f.id === id ? { ...f, isDeleted: true, updatedAt: now } : f));
    }

    await saveAllFaqs(allFaqs);

    return NextResponse.json({
      success: true,
      message: hard ? "FAQ permanently deleted" : "FAQ moved to trash (soft deleted)",
    });
  } catch (err: any) {
    console.error("DELETE /api/admin/faqs error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to delete FAQ" },
      { status: 500 }
    );
  }
}
