import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { generatePDF } from "@/utils/pdfGenerator";
import { connectToDatabase } from "@/lib/mongodb";


export async function POST(request: Request) {
  try {
    let fields: Record<string, any> = {};
    const files: { filename: string; content: Buffer }[] = [];

    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      for (const [key, value] of formData.entries()) {
        if (value instanceof File && value.name && value.size > 0) {
          const buffer = Buffer.from(await value.arrayBuffer());
          files.push({
            filename: value.name,
            content: buffer,
          });
        } else if (typeof value === "string") {
          fields[key] = value;
        }
      }
    } else {
      fields = await request.json();
      // Support base64 encoded attachments in JSON
      if (fields.resumeFile && fields.resumeFileName) {
        const base64Data = fields.resumeFile.split(";base64,").pop();
        if (base64Data) {
          files.push({
            filename: fields.resumeFileName,
            content: Buffer.from(base64Data, "base64"),
          });
        }
        delete fields.resumeFile;
        delete fields.resumeFileName;
      }
    }

    // Configure GoDaddy Workspace / SMTP transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtpout.secureserver.net",
      port: parseInt(process.env.SMTP_PORT || "465"),
      secure: true,
      auth: {
        user: process.env.SMTP_USER || "info@thermovaultsystems.com",
        pass: process.env.SMTP_PASS || "9325372062@963",
      },
      tls: {
        rejectUnauthorized: false // Avoid potential certificate issues on GoDaddy SMTP out
      }
    });

    // Format fields as HTML
    let htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded-lg;">
        <h2 style="color: #0c2340; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">New Website Form Submission</h2>
        <p style="color: #64748b; font-size: 14px;">A new submission was received from the website. Details below:</p>
        <table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse; width: 100%; border: 1px solid #cbd5e1; font-size: 14px; margin-top: 15px;">
          <thead>
            <tr style="background-color: #0c2340; color: white;">
              <th align="left" style="padding: 10px;">Field Name</th>
              <th align="left" style="padding: 10px;">Submitted Value</th>
            </tr>
          </thead>
          <tbody>
    `;

    for (const [key, value] of Object.entries(fields)) {
      if (key === "formType" || key === "resumeFile" || key === "resumeFileName") continue;
      
      // Capitalize field name
      const fieldLabel = key
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (str) => str.toUpperCase());

      htmlContent += `
        <tr>
          <td style="font-weight: bold; background-color: #f8fafc; color: #334155; width: 35%;">${fieldLabel}</td>
          <td style="color: #0f172a;">${typeof value === "object" ? JSON.stringify(value) : value}</td>
        </tr>
      `;
    }

    htmlContent += `
          </tbody>
        </table>
        ${files.length > 0 ? `<p style="color: #3b82f6; font-size: 13px; font-weight: bold; margin-top: 15px;">✓ Attached: ${files.map(f => f.filename).join(", ")}</p>` : ""}
        <div style="margin-top: 30px; font-size: 11px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 15px;">
          ThermoVault Systems Outgoing Mailer
        </div>
      </div>
    `;

    const formName = fields.formType || "Contact Inquiry";

    // Generate PDF attachment
    const pdfBuffer = await generatePDF(fields, formName);
    const pdfFilename = `${formName.toLowerCase().replace(/[^a-z0-9]+/g, "_")}_submission.pdf`;

    const recipients = ["info@thermovaultsystems.com"];
    if (fields.email && typeof fields.email === "string" && fields.email.trim() !== "") {
      recipients.push(fields.email.trim());
    }

    const mailOptions = {
      from: `"ThermoVault Systems" <info@thermovaultsystems.com>`,
      to: recipients.join(", "),
      subject: `[Web Portal] ${formName} - ${fields.name || fields.email || "New Submission"}`,
      html: htmlContent,
      attachments: [
        ...files,
        {
          filename: pdfFilename,
          content: pdfBuffer,
          contentType: "application/pdf"
        }
      ],
    };

    await transporter.sendMail(mailOptions);

    // Save submission to MongoDB leads collection
    try {
      const { db } = await connectToDatabase();
      const leadId = `lead-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      // Categorize type based on formType
      let leadType = "inquiry";
      const ft = (fields.formType || "").toLowerCase();
      if (ft.includes("career") || ft.includes("job")) {
        leadType = "career";
      } else if (ft.includes("subsidy")) {
        leadType = "subsidy";
      }

      const newLead = {
        id: leadId,
        name: fields.name || fields.email || "Anonymous",
        email: fields.email || "",
        phone: fields.phone || "",
        company: fields.company || fields.business || "",
        productInterestedIn: fields.productInterestedIn || fields.position || fields.formType || "General Inquiry",
        businessType: fields.businessType || fields.bizType || "",
        capacity: fields.roomCapacity || fields.chamberCapacity || fields.size || "",
        notes: fields.requirements || fields.coverNote || fields.notes || "",
        type: leadType,
        source: "Website",
        status: "New Lead",
        date: new Date().toISOString(),
        metadata: {
          ...fields,
          attachments: files.map(f => f.filename)
        }
      };

      await db.collection("leads").insertOne(newLead);
      console.log("Successfully saved lead to MongoDB:", leadId);
    } catch (dbErr) {
      // Log db error but do not fail the request since email has been sent successfully
      console.error("Failed to save lead to MongoDB:", dbErr);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error sending email via Nodemailer:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to send email" },
      { status: 500 }
    );
  }
}
