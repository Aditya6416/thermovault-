import PDFDocument from "pdfkit";
import path from "path";
import fs from "fs";

/**
 * Generates a clean, corporate-styled PDF of the form submission.
 */
export function generatePDF(fields: Record<string, any>, formName: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: "A4", margin: 50 });
      const chunks: Buffer[] = [];

      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));
      doc.on("error", (err) => reject(err));

      // Register custom fonts (Roboto Regular and Roboto Bold) to prevent Helvetica.afm lookup errors
      const fontRegularPath = path.join(process.cwd(), "public", "fonts", "Roboto-Regular.ttf");
      const fontBoldPath = path.join(process.cwd(), "public", "fonts", "Roboto-Bold.ttf");

      let fontRegular = "Helvetica";
      let fontBold = "Helvetica-Bold";

      if (fs.existsSync(fontRegularPath)) {
        doc.registerFont("Roboto-Regular", fontRegularPath);
        fontRegular = "Roboto-Regular";
      }

      if (fs.existsSync(fontBoldPath)) {
        doc.registerFont("Roboto-Bold", fontBoldPath);
        fontBold = "Roboto-Bold";
      }

      // Draw Header Logo
      const logoPath = path.join(process.cwd(), "public", "images", "logo.png");
      if (fs.existsSync(logoPath)) {
        doc.image(logoPath, 50, 40, { width: 140 });
      } else {
        doc.fillColor("#0c2340")
           .font(fontBold)
           .fontSize(18)
           .text("THERMOVAULT SYSTEMS", 50, 45);
      }

      // Company Info Header (Right aligned)
      doc.fillColor("#64748b")
         .font(fontRegular)
         .fontSize(8)
         .text("ThermoVault Systems Private Limited", 350, 40, { align: "right" })
         .text("Gate No. 1051, Shop No. 05,", 350, 50, { align: "right" })
         .text("Shikrapur, Pune - 412208", 350, 60, { align: "right" })
         .text("info@thermovaultsystems.com", 350, 70, { align: "right" })
         .text("+91 80550 10620", 350, 80, { align: "right" });

      // Horizontal line separator
      doc.moveTo(50, 105)
         .lineTo(545, 105)
         .strokeColor("#cbd5e1")
         .lineWidth(1)
         .stroke();

      // Form Heading
      doc.fillColor("#0c2340")
         .font(fontBold)
         .fontSize(14)
         .text(formName.toUpperCase(), 50, 120);

      // Unique submission details
      const submissionId = `TV-${Date.now().toString().slice(-6)}-${Math.floor(1000 + Math.random() * 9000)}`;
      const submissionDate = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" });

      doc.fillColor("#64748b")
         .font(fontRegular)
         .fontSize(9)
         .text(`Reference ID: ${submissionId}`, 50, 140)
         .text(`Date & Time: ${submissionDate} (IST)`, 50, 152);

      // Horizontal line
      doc.moveTo(50, 172)
         .lineTo(545, 172)
         .strokeColor("#e2e8f0")
         .lineWidth(0.5)
         .stroke();

      // Content Table / Key-Value List
      let currentY = 190;
      const keyColX = 50;
      const valColX = 200;
      const rowHeight = 28;
      const tableWidth = 495; // 545 - 50

      // Table Header Row
      doc.rect(50, currentY, tableWidth, rowHeight)
         .fill("#0c2340");
      doc.fillColor("#ffffff")
         .font(fontBold)
         .fontSize(9)
         .text("Field Name", keyColX + 10, currentY + 9)
         .text("Submitted Details", valColX + 10, currentY + 9);
      currentY += rowHeight;

      let isRowAlternate = false;

      for (const [key, value] of Object.entries(fields)) {
        if (
          key === "formType" ||
          key === "resumeFile" ||
          key === "resumeFileName" ||
          key === "resume"
        ) continue;

        // Clean & Format Label
        const fieldLabel = key
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (str) => str.toUpperCase());

        let displayValue = typeof value === "object" ? JSON.stringify(value) : String(value);

        // Row background color
        if (isRowAlternate) {
          doc.rect(50, currentY, tableWidth, rowHeight)
             .fill("#f8fafc");
        } else {
          doc.rect(50, currentY, tableWidth, rowHeight)
             .fill("#ffffff");
        }

        // Row border outline
        doc.rect(50, currentY, tableWidth, rowHeight)
           .strokeColor("#e2e8f0")
           .lineWidth(0.5)
           .stroke();

        // Vertical divider line in table
        doc.moveTo(valColX, currentY)
           .lineTo(valColX, currentY + rowHeight)
           .strokeColor("#e2e8f0")
           .stroke();

        // Column 1: Field Name
        doc.fillColor("#334155")
           .font(fontBold)
           .fontSize(8.5)
           .text(fieldLabel, keyColX + 10, currentY + 9);

        // Column 2: Value
        doc.fillColor("#0f172a")
           .font(fontRegular)
           .fontSize(8.5)
           .text(displayValue, valColX + 10, currentY + 9, {
             width: tableWidth - (valColX - keyColX) - 20,
             height: rowHeight - 6,
             lineBreak: true,
             ellipsis: true
           });

        currentY += rowHeight;
        isRowAlternate = !isRowAlternate;

        // Check if page boundary exceeded, add page if necessary
        if (currentY > 730) {
          doc.addPage();
          currentY = 50;
        }
      }

      // Add a clean footer line and note on the last page
      doc.moveTo(50, 750)
         .lineTo(545, 750)
         .strokeColor("#cbd5e1")
         .lineWidth(0.5)
         .stroke();

      doc.fillColor("#94a3b8")
         .font(fontRegular)
         .fontSize(7.5)
         .text("This is an automatically generated system PDF document from the ThermoVault Systems Web Portal.", 50, 762, { align: "center" })
         .text("ThermoVault Systems Private Limited © 2026. All rights reserved.", 50, 774, { align: "center" });

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Generates an official project progress sheet PDF.
 */
export function generateProjectProgressPDF(project: { name: string; clientName?: string; milestones: any[] }, customMessage?: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: "A4", margin: 50 });
      const chunks: Buffer[] = [];

      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));
      doc.on("error", (err) => reject(err));

      const fontRegularPath = path.join(process.cwd(), "public", "fonts", "Roboto-Regular.ttf");
      const fontBoldPath = path.join(process.cwd(), "public", "fonts", "Roboto-Bold.ttf");

      let fontRegular = "Helvetica";
      let fontBold = "Helvetica-Bold";

      if (fs.existsSync(fontRegularPath)) {
        doc.registerFont("Roboto-Regular", fontRegularPath);
        fontRegular = "Roboto-Regular";
      }
      if (fs.existsSync(fontBoldPath)) {
        doc.registerFont("Roboto-Bold", fontBoldPath);
        fontBold = "Roboto-Bold";
      }

      // Draw Header Logo
      const logoPath = path.join(process.cwd(), "public", "images", "logo.png");
      if (fs.existsSync(logoPath)) {
        doc.image(logoPath, 50, 40, { width: 140 });
      } else {
        doc.fillColor("#0c2340")
           .font(fontBold)
           .fontSize(18)
           .text("THERMOVAULT SYSTEMS", 50, 45);
      }

      // Company Info Header
      doc.fillColor("#64748b")
         .font(fontRegular)
         .fontSize(8)
         .text("ThermoVault Systems Private Limited", 350, 40, { align: "right" })
         .text("Gate No. 1051, Shop No. 05,", 350, 50, { align: "right" })
         .text("Shikrapur, Pune - 412208", 350, 60, { align: "right" })
         .text("info@thermovaultsystems.com", 350, 70, { align: "right" })
         .text("+91 80550 10620", 350, 80, { align: "right" });

      // Horizontal divider
      doc.moveTo(50, 105)
         .lineTo(545, 105)
         .strokeColor("#cbd5e1")
         .lineWidth(1)
         .stroke();

      // Heading
      doc.fillColor("#0c2340")
         .font(fontBold)
         .fontSize(13)
         .text("PROJECT PROGRESS REPORT", 50, 120);

      doc.fillColor("#64748b")
         .font(fontRegular)
         .fontSize(8.5)
         .text(`Project Name: ${project.name}`, 50, 138);

      if (project.clientName) {
        doc.text(`Client Name: ${project.clientName}`, 50, 150)
           .text(`Report Date: ${new Date().toLocaleDateString("en-US", { timeZone: "Asia/Kolkata" })}`, 50, 162);
      } else {
        doc.text(`Report Date: ${new Date().toLocaleDateString("en-US", { timeZone: "Asia/Kolkata" })}`, 50, 150);
      }

      let currentY = project.clientName ? 187 : 175;

      if (customMessage && customMessage.trim()) {
        doc.fillColor("#0c2340")
           .font(fontBold)
           .fontSize(9)
           .text("Status Update Comments / Remarks:", 50, currentY);
        currentY += 14;

        doc.fillColor("#334155")
           .font(fontRegular)
           .fontSize(8.5)
           .text(customMessage.trim(), 50, currentY, { width: 495, lineBreak: true });
        
        currentY = doc.y + 20;
      }

      // Milestones table header
      doc.rect(50, currentY, 495, 22)
         .fill("#0c2340");
      doc.fillColor("#ffffff")
         .font(fontBold)
         .fontSize(8.5)
         .text("Phase", 55, currentY + 7)
         .text("Milestone Details", 110, currentY + 7)
         .text("Target Date", 380, currentY + 7)
         .text("Status", 475, currentY + 7);

      currentY += 22;

      let isAlternate = false;
      const milestones = project.milestones || [];

      for (let i = 0; i < milestones.length; i++) {
        const m = milestones[i];
        const rowHeight = 36;

        // Page boundary check
        if (currentY + rowHeight > 730) {
          doc.addPage();
          currentY = 50;

          // Re-draw table header on new page
          doc.rect(50, currentY, 495, 22)
             .fill("#0c2340");
          doc.fillColor("#ffffff")
             .font(fontBold)
             .fontSize(8.5)
             .text("Phase", 55, currentY + 7)
             .text("Milestone Details", 110, currentY + 7)
             .text("Target Date", 380, currentY + 7)
             .text("Status", 475, currentY + 7);
          currentY += 22;
        }

        // Row background
        if (isAlternate) {
          doc.rect(50, currentY, 495, rowHeight).fill("#f8fafc");
        } else {
          doc.rect(50, currentY, 495, rowHeight).fill("#ffffff");
        }

        // Draw row outline border
        doc.rect(50, currentY, 495, rowHeight)
           .strokeColor("#e2e8f0")
           .lineWidth(0.5)
           .stroke();

        // Phase number
        doc.fillColor("#334155")
           .font(fontBold)
           .fontSize(8.5)
           .text(`Phase ${i + 1}`, 55, currentY + 13);

        // Milestone Details
        doc.fillColor("#0c2340")
           .font(fontBold)
           .fontSize(8.5)
           .text(m.title, 110, currentY + 7);

        doc.fillColor("#475569")
           .font(fontRegular)
           .fontSize(8)
           .text(m.description || "", 110, currentY + 17, { width: 250, height: 16, ellipsis: true });

        // Date
        doc.fillColor("#334155")
           .font(fontRegular)
           .fontSize(8)
           .text(m.date, 380, currentY + 13);

        // Status
        let statusText = String(m.status).toUpperCase();
        if (m.status === "completed") {
          doc.fillColor("#059669");
        } else if (m.status === "current") {
          doc.fillColor("#2563eb");
          statusText = "IN PROGRESS";
        } else {
          doc.fillColor("#64748b");
        }
        doc.font(fontBold)
           .fontSize(8)
           .text(statusText, 475, currentY + 13);

        currentY += rowHeight;
        isAlternate = !isAlternate;
      }

      // Footer
      doc.moveTo(50, 750)
         .lineTo(545, 750)
         .strokeColor("#cbd5e1")
         .lineWidth(0.5)
         .stroke();

      doc.fillColor("#94a3b8")
         .font(fontRegular)
         .fontSize(7.5)
         .text("This is an official project progress document from ThermoVault Systems Private Limited.", 50, 762, { align: "center" })
         .text("ThermoVault Systems Private Limited © 2026. All rights reserved.", 50, 774, { align: "center" });

      doc.end();
    } catch (e) {
      reject(e);
    }
  });
}
