# ThermoVault Systems Web Portal & Admin Dashboard

Welcome to the official repository for the **ThermoVault Systems** Web Portal. This is a production-ready, highly responsive Next.js application built using React, TypeScript, and MongoDB. It comprises a modern, premium public website showcasing cold chain engineering solutions and a self-contained, feature-rich admin control panel for content management, inquiry capturing, and client project tracking.

---

## 🛠️ Technology Stack

* **Frontend Framework**: Next.js 16 (App Router) & React 19
* **Language**: TypeScript
* **Styling**: Tailwind CSS & Vanilla CSS
* **Database**: MongoDB (via official native Driver)
* **Animations**: Framer Motion
* **Vector Icons**: Lucide React
* **Email Service**: Nodemailer (integrated with GoDaddy Workspace SMTP)
* **Document Generation**: PDFKit (custom-built letterhead PDF engine)

---

## ✨ Features Breakdown

### 1. Public Portal & Pages
* **Homepage**: High-converting landing page with smooth CSS transitions, product galleries, and dynamic testimonials.
* **About Page**: Showcases company vision, founder messaging, and team history.
* **Services & Products**: Detailed description of cold rooms, ripening chambers, and engineering specs.
* **Capital Subsidy Calculator & Assistant**: Helps farmers, FPOs, and businesses calculate credit-linked capital back-ended subsidies (NHB / MIDH schemes).
* **Careers Portal**: Displays active engineering and installation job openings.
* **Interactive Project Tracker**: Allows customers to enter their project ID and view real-time milestone progress (e.g. site assessment, PUF panels installation, compressor setup).

### 2. Thermo-Admin Panel (`/thermo-admin`)
Accessible via `/thermo-admin`, protected by a passcode gate.
* **Overview Dashboard**: Analytics cards tracking total inquiries, active construction projects, job applications, and database status.
* **Inquiry/Lead Management**: Interactive table listing all incoming website inquiries. Admin can view detailed specs, add notes, update statuses, or filter submissions.
* **Direct Content Management**: Add, edit, or delete items instantly across public sections:
  * Blog Posts (with SEO keywords & category filters)
  * Services & Technical Specifications
  * Portfolios & Projects
  * FAQs & Testimonials
  * Global SEO Meta Tags & Page Headers
* **Client Progress Dispatcher**: Send updates directly to the client's inbox:
  * Select active project.
  * Personalize client details (Name, Email).
  * Edit construction milestones (Phase titles, dates, descriptions, status).
  * Compose custom remarks.
  * Click **Save** to write back to MongoDB.
  * Click **Dispatch** to generate an official progress PDF and email it directly.

---

## 📁 Project Directory Structure

```text
thermovault-main/
├── .env.local                  # Environment variables (DB, Mailer)
├── next.config.ts              # Next.js configurations (pdfkit external config)
├── package.json                # Project dependencies
├── tsconfig.json               # TypeScript compiler config
├── public/
│   ├── images/                 # Image assets (logos, background grids)
│   └── fonts/                  # TrueType fonts (Roboto-Regular, Roboto-Bold)
└── src/
    ├── app/                    # Next.js App Router Routes
    │   ├── layout.tsx          # Main HTML structure, metadata & global navigation
    │   ├── page.tsx            # Main Homepage
    │   ├── about/              # About page
    │   ├── subsidy/            # Subsidy details
    │   ├── careers/            # Jobs list
    │   ├── contact/            # Inquiry page
    │   ├── projects/           # Portfolios list
    │   ├── thermo-admin/       # Admin Dashboard UI Panel
    │   │   └── page.tsx        # Dashboard Main Component
    │   └── api/                # API Endpoints
    │       ├── contact/
    │       │   └── route.ts    # Contact form submissions (Mailer & Leads DB insertion)
    │       └── thermo-admin/
    │           ├── route.ts    # DB CRUD handler (GET, POST actions)
    │           └── upload/
    │               └── route.ts # Image assets uploader
    ├── lib/
    │   └── mongodb.ts          # MongoDB connection helper (Connection Pool)
    └── utils/
        └── pdfGenerator.ts     # PDFKit drawing engine (Letterhead & Project Progress PDF)
```

---

## 🔄 System Architecture & Data Flows

### A. Lead Capture Flow
When a user submits any contact or application form on the website:
1. The form data is posted to `/api/contact` ([route.ts](file:///d:/projects2026downloads/Thermovault-main/src/app/api/contact/route.ts)).
2. The endpoint calls `generatePDF` ([pdfGenerator.ts](file:///d:/projects2026downloads/Thermovault-main/src/utils/pdfGenerator.ts)) to build a professional PDF matching the letterhead.
3. Nodemailer connects to GoDaddy SMTP using environment variables and routes the submission details + PDF copy to `info@thermovaultsystems.com` and a courtesy copy to the visitor.
4. The endpoint opens a connection via `connectToDatabase()` ([mongodb.ts](file:///d:/projects2026downloads/Thermovault-main/src/lib/mongodb.ts)) and inserts the lead record into the `leads` collection in the MongoDB database.
5. The lead immediately populates the **Leads Table** inside `/thermo-admin`.

### B. Client Progress Dispatch Flow
Admin can compose and dispatch construction updates:
1. Admin selects a project under `/thermo-admin` -> **Client Updates**.
2. Client name, email, and milestone milestones are fetched from the database and loaded into editable input fields.
3. If details are incorrect, the admin adjusts the text or milestones and clicks **Save Project & Milestones** (makes a `POST` request to `/api/thermo-admin` to overwrite the database values).
4. The admin clicks **Dispatch Progress Report**:
   * It sends a `POST` request to `/api/thermo-admin` with action `send_client_update`.
   * The API calls `generateProjectProgressPDF` to compile a clean progress sheet PDF.
   * An email is dispatched addressing the client by name (e.g. `Dear Omkar,`) with the PDF attached.

---

## 🔐 Configuration (`.env.local`)

To run the application locally or on a production server, create a `.env.local` file in the root folder with the following variables:

```env
# MongoDB Atlas Database URL
MONGODB_URI=mongodb+srv://<db_user>:<db_password>@<db_cluster>.ecodna8.mongodb.net/?appName=<db_name>

# Nodemailer SMTP Configuration (GoDaddy Workspace)
SMTP_HOST=smtpout.secureserver.net
SMTP_PORT=465
SMTP_USER=info@thermovaultsystems.com
SMTP_PASS=your_smtp_password
```

> [!WARNING]
> Keep `.env.local` secure and never commit it to public version control repositories (Git). It is ignored by default in `.gitignore`.

---

## 🚀 Running the Project Locally

### 1. Install Dependencies
Run the package installer to configure packages:
```bash
npm install
```

### 2. Configure Network Access
Before starting, ensure your local public IP address (or `0.0.0.0/0`) is whitelisted in your **MongoDB Atlas Console** under **Security -> Network Access**. Otherwise, connection requests will throw TLS Alert 80 blocks.

### 3. Spin Up Development Server
Run the local dev server:
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser. Navigating to **`/thermo-admin`** will compile and open the administrative control panel (default passcode is `admin123`).

### 4. Build for Production
To test production builds and verify bundling optimization:
```bash
npm run build
npm run start
```
