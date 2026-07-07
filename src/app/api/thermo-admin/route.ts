/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import nodemailer from "nodemailer";

async function notifyClientsOnTrackerUpdate(newTrackerData: any[], db: any) {
  try {
    // 1. Fetch old tracker data from the DB
    const oldTracker = await db.collection("tracker").find({}).toArray();
    const oldTrackerMap = new Map<string, any>(oldTracker.map((p: any) => [p.id, p]));

    // Configure transporter (same credentials as contact route)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtpout.secureserver.net",
      port: parseInt(process.env.SMTP_PORT || "465"),
      secure: true,
      auth: {
        user: process.env.SMTP_USER || "info@thermovaultsystems.com",
        pass: process.env.SMTP_PASS || "9325372062@963",
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    for (const project of newTrackerData) {
      const email = project.clientEmail ? String(project.clientEmail).trim() : "";
      if (!email) continue;

      const oldProject = oldTrackerMap.get(project.id);
      
      // Determine if milestones have changed or if project is new
      let shouldNotify = false;
      if (!oldProject) {
        // Brand new project started!
        shouldNotify = true;
      } else {
        // Compare clientEmail or milestones
        const oldEmail = oldProject.clientEmail ? String(oldProject.clientEmail).trim() : "";
        if (oldEmail !== email) {
          shouldNotify = true;
        } else {
          // Compare milestones array
          const oldMilestones = oldProject.milestones || [];
          const newMilestones = project.milestones || [];
          
          if (oldMilestones.length !== newMilestones.length) {
            shouldNotify = true;
          } else {
            // Compare each milestone
            for (let i = 0; i < newMilestones.length; i++) {
              const om = oldMilestones[i] || {};
              const nm = newMilestones[i] || {};
              if (
                om.title !== nm.title ||
                om.date !== nm.date ||
                om.status !== nm.status ||
                om.description !== nm.description
              ) {
                shouldNotify = true;
                break;
              }
            }
          }
        }
      }

      if (shouldNotify) {
        console.log(`Sending progress update email to client: ${email} for project: ${project.name}`);
        
        // Build email HTML content
        let milestoneRows = "";
        const milestones = project.milestones || [];
        milestones.forEach((m: any, idx: number) => {
          let statusBadge = "";
          let rowStyle = "";
          if (m.status === "completed") {
            statusBadge = `<span style="background-color: #d1fae5; color: #065f46; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; border: 1px solid #a7f3d0;">✓ Completed</span>`;
            rowStyle = "background-color: #f0fdf4;";
          } else if (m.status === "current") {
            statusBadge = `<span style="background-color: #dbeafe; color: #1e40af; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; border: 1px solid #bfdbfe;">⚡ In Progress</span>`;
            rowStyle = "background-color: #eff6ff; font-weight: bold;";
          } else {
            statusBadge = `<span style="background-color: #f1f5f9; color: #475569; padding: 4px 8px; border-radius: 4px; font-size: 11px; border: 1px solid #e2e8f0;">Upcoming</span>`;
            rowStyle = "color: #94a3b8;";
          }

          milestoneRows += `
            <tr style="${rowStyle} border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 12px; font-family: monospace; font-size: 13px; text-align: center;">Phase ${idx + 1}</td>
              <td style="padding: 12px; font-size: 13px;">
                <div style="font-weight: bold; color: #0c2340;">${m.title}</div>
                <div style="font-size: 11px; margin-top: 4px; line-height: 1.4; color: #475569;">${m.description}</div>
              </td>
              <td style="padding: 12px; font-size: 12px; font-family: monospace; color: #334155;">${m.date}</td>
              <td style="padding: 12px; text-align: center;">${statusBadge}</td>
            </tr>
          `;
        });

        const htmlMailContent = `
          <div style="font-family: Arial, sans-serif; max-width: 650px; margin: 0 auto; padding: 25px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
            <div style="text-align: center; border-bottom: 2px solid #3b82f6; padding-bottom: 15px; margin-bottom: 20px;">
              <h2 style="color: #0c2340; margin: 0; font-size: 20px;">THERMOVAULT SYSTEMS</h2>
              <p style="color: #64748b; font-size: 12px; margin: 5px 0 0 0;">Project Progress Tracker Notification</p>
            </div>
            
            <p style="color: #334155; font-size: 14px; line-height: 1.5;">
              Dear ${project.clientName || "Client"},
            </p>
            <p style="color: #334155; font-size: 14px; line-height: 1.5;">
              We are pleased to share the latest progress update for your active project: <strong style="color: #0c2340;">${project.name}</strong>.
            </p>
            <p style="color: #334155; font-size: 14px; line-height: 1.5;">
              Our engineering team is working at each phase to construct your cold storage infrastructure with premium quality standards. Below is the updated status of your project milestones:
            </p>

            <table cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse; border: 1px solid #cbd5e1; margin-top: 20px; font-family: sans-serif;">
              <thead>
                <tr style="background-color: #0c2340; color: #ffffff; text-align: left; font-size: 12px;">
                  <th style="padding: 12px; width: 15%; text-align: center;">Phase</th>
                  <th style="padding: 12px; width: 50%;">Milestone Details</th>
                  <th style="padding: 12px; width: 15%;">Target Date</th>
                  <th style="padding: 12px; width: 20%; text-align: center;">Status</th>
                </tr>
              </thead>
              <tbody>
                ${milestoneRows}
              </tbody>
            </table>

            <div style="margin-top: 25px; padding: 15px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 12px; color: #475569; line-height: 1.5;">
              <strong>Live Tracking:</strong> You can also track your project progress live in real time on our website dashboard at any time by selecting your project from the tracker dropdown.
            </div>

            <p style="color: #334155; font-size: 14px; line-height: 1.5; margin-top: 25px;">
              If you have any questions or require revisions, please contact your project manager or reply directly to this email.
            </p>

            <div style="margin-top: 35px; border-top: 1px solid #e2e8f0; padding-top: 15px; text-align: center; font-size: 11px; color: #94a3b8;">
              <p style="margin: 0; font-weight: bold; color: #64748b;">ThermoVault Systems Private Limited</p>
              <p style="margin: 5px 0 0 0;">Gate No. 1051, Shop No. 05, Shikrapur, Pune - 412208</p>
              <p style="margin: 3px 0 0 0;">info@thermovaultsystems.com | +91 80550 10620</p>
            </div>
          </div>
        `;

        const mailOptions = {
          from: `"ThermoVault Systems" <info@thermovaultsystems.com>`,
          to: email,
          subject: `[Project Update] ${project.name} - Progress Tracking Notification`,
          html: htmlMailContent,
        };

        await transporter.sendMail(mailOptions);
        console.log(`Successfully sent project tracking update email to ${email}`);
      }
    }
  } catch (err) {
    console.error("Error in notifyClientsOnTrackerUpdate:", err);
  }
}


const defaultPages = {
  about: {
    hero_title: "About ThermoVault Systems",
    hero_subtitle: "Engineering Reliable Cold Chain Infrastructure",
    hero_description: "ThermoVault Systems is a leading cold chain engineering company specializing in the design, supply, installation and maintenance of advanced cold storage and refrigeration solutions.",
    founder_name: "Omkar Naikade",
    founder_title: "Founder, ThermoVault Systems",
    founder_quote: "ThermoVault Systems was built on a simple belief — every business deserves reliable cold chain solutions backed by engineering excellence and honest service.",
    founder_message_1: "We started this journey in 2026 with a vision to deliver customized, energy-efficient and future-ready cold storage solutions that help businesses grow without compromising on quality.",
    founder_message_2: "Our commitment is to build long-term partnerships by delivering projects that are dependable, efficient and designed for performance."
  },
  subsidy: {
    hero_title: "Capital Subsidy Eligibility & Assistance",
    hero_description: "We assist growers, FPOs, and businesses in securing credit-linked capital back-ended subsidies for cold storage projects.",
    scheme1_title: "NHB (National Horticulture Board)",
    scheme1_description: "Capital investment subsidy scheme for construction/expansion/modernization of cold storage and primary processing units.",
    scheme2_title: "MIDH (Mission for Integrated Development of Horticulture)",
    scheme2_description: "Assistance for cold chain infrastructure, packhouses, ripening chambers, and refrigerated transport vehicles."
  },
  careers: {
    hero_title: "Join Our Engineering Team",
    hero_description: "Build the future of clean, efficient, and reliable thermal storage solutions across India.",
    jobs: []
  }
};

const defaultServices = [
  {
    title: "Modular Cold Rooms",
    desc: "Custom-built cold rooms for any temperature ranges with PUF panels and precision engineering.",
    image: "/images/cold_room_modular.png",
    slug: "modular-cold-rooms",
    icon: "Snowflake",
    temperatureRange: "-25°C to +15°C",
    technicalSpecifications: [
      "PUF Insulation: Cam-locked high density PUF panels with 120mm core thickness.",
      "Vapor Barrier: Tongue-and-groove joint fittings matching vapor barrier rules.",
      "Heavy Duty Flooring: Pre-insulated floor panels with heavy-duty aluminum chequered plates.",
      "Pressure Relief System: Pressure relief valves for extreme low-temperature adjustments."
    ],
    industriesServed: [
      "Dairy processing units",
      "Agricultural warehouses",
      "Frozen food processing plants",
      "Logistics hubs"
    ]
  },
  {
    title: "Refrigeration Systems",
    desc: "High-performance refrigeration systems for industrial and commercial applications.",
    image: "/images/refrigeration_system.png",
    slug: "refrigeration-systems",
    icon: "Settings",
    temperatureRange: "Varies by TR Load",
    technicalSpecifications: [
      "Compressor Units: Scroll and semi-hermetic compressor units (Copeland, Bitzer).",
      "Condensing Grids: Air-cooled coaxial condensing grids or shell-and-tube water condensers.",
      "Eco Refrigerants: Refrigerant options matching low-GWP criteria (R404A, R134a, R448A).",
      "Safety Grids: Anti-vibration compressor mounts and dual high/low pressure cut-out grids."
    ],
    industriesServed: [
      "Industrial cold stores",
      "Chemical plants",
      "Slaughterhouses",
      "Ripening depots"
    ]
  },
  {
    title: "Mushroom & Saffron Cultivation",
    desc: "Precision growth chambers optimized with automated CO2, temperature, grow lights, and humidity controls.",
    image: "/images/mushroom_saffron_cultivation.png",
    slug: "mushroom-saffron-cultivation",
    icon: "Sprout",
    temperatureRange: "+12°C to +28°C (Humidity Control: 60% - 95%)",
    technicalSpecifications: [
      "PUF Insulation Panels: High-density thermal envelope maintaining perfect relative humidity.",
      "Precision Micro-Climate: Precision temperature & humidity control tailored to growing cycles.",
      "HEPA Fresh Air Exchange: Automated air exchange with medical-grade HEPA particle filters.",
      "CO2 Levels Ventilation: Integrated CO2 monitoring & automated damper ventilation system.",
      "Stainless Steel Shelves: SS-304 grow racks with complete corrosion and rust resistance.",
      "IoT growth telemetry: IoT-enabled remote monitoring & live alerts for cultivation safety."
    ],
    industriesServed: [
      "Mushroom Cultivation Rooms",
      "Saffron Cultivation Chambers",
      "Seed Germination Rooms",
      "Agri Research Facilities",
      "Herbal & Medicinal Plants"
    ]
  },
  {
    title: "Clean Rooms",
    desc: "ISO-compliant sterile chambers engineered with HEPA filtration, differential pressure controls, and magnetic airlocks.",
    image: "/images/industry_pharma.png",
    slug: "clean-rooms",
    icon: "ShieldCheck",
    temperatureRange: "+18°C to +22°C (Relative Humidity: 45% - 55%)",
    technicalSpecifications: [
      "HEPA Filters: ISO class particle control grids with absolute HEPA filtration.",
      "Sterile Panels: Stainless steel flush wall panels preventing bacterial dust collection.",
      "Pressure Control: Differential pressure gauges monitoring sealed boundaries.",
      "Magnetic Airlocks: Airlock entryways and automated interlocking magnetic doors."
    ],
    industriesServed: [
      "Pharmaceutical manufacturers",
      "Diagnostic testing laboratories",
      "Electronic microchip assemblies"
    ]
  },
  {
    title: "Fruits Ripening Chambers",
    desc: "Controlled atmosphere ripening chambers for bananas, mangoes & more.",
    image: "/images/ripening_chamber.png",
    slug: "ripening-chambers",
    icon: "Calendar",
    temperatureRange: "+14°C to +20°C (Relative Humidity: 90% - 95%)",
    technicalSpecifications: [
      "Ethylene Control: Automated ethylene gas dosing controllers with leak sensors.",
      "Airflow Tunnels: Forced-air ventilation flow tunnels ensuring uniform ripening speeds.",
      "Venting Cycles: Precision CO2 exhaust venting cycles to prevent fruit decay.",
      "PLC Presets: PLC program panels storing preset ripening curves by crop type."
    ],
    industriesServed: [
      "Banana wholesalers",
      "Mango export growers",
      "Agricultural ripening depots"
    ]
  },
  {
    title: "Blast Chillers",
    desc: "Rapid cooling & freezing solutions to lock freshness and extend shelf life.",
    image: "/images/blast_chiller.png",
    slug: "blast-chillers",
    icon: "Wind",
    temperatureRange: "+70°C to -18°C in 90 minutes",
    technicalSpecifications: [
      "High Velocity Fans: High velocity air blast fans drawing heat away rapidly.",
      "Defrost Bypass: Deep fin evaporator coils with automatic hot-gas defrost bypass.",
      "Needle Probes: Integrated core food temperature needle insertion probes.",
      "Thick Insulation: Extra-thick 150mm insulation core panel rigging."
    ],
    industriesServed: [
      "Commercial kitchens",
      "Catering companies",
      "Poultry processing units",
      "Sea food exporters"
    ]
  },
  {
    title: "Consultation & Sizing",
    desc: "Precision thermal load calculations, custom airflow design, and bankable DPR subsidy planning.",
    image: "/images/technician.png",
    slug: "consultation",
    icon: "Ruler",
    temperatureRange: "Analytical Review",
    technicalSpecifications: [
      "Heat Calculations: Thermal heat gain load calculations (insulation + products + users).",
      "Evaporator CAD: CAD drafting of layout blueprints showing evaporator air coverage.",
      "Capital Schemes: Government subsidy eligibility checklists (NABARD, NHB schemes).",
      "Feasibility DPR: Detailed project reports (DPR) matching banking criteria."
    ],
    industriesServed: [
      "Cold room buyers",
      "Agricultural startups",
      "Banking institutions"
    ]
  },
  {
    title: "AMC & Maintenance",
    desc: "Annual maintenance contracts for optimal performance and longer equipment life.",
    image: "/images/amc_maintenance.png",
    slug: "amc",
    icon: "Wrench",
    temperatureRange: "24/7 Technical Response",
    technicalSpecifications: [
      "Quarterly Audits: Four quarterly preventative checkups (coil checks, current loads).",
      "Refill & Align: Compressor oil refills, filter dryer changes, and belt adjustments.",
      "Emergency SLA: Priority response within 4 hours in Pune and surrounding MIDC zones.",
      "Telemetry Diagnostics: Free remote dashboard telemetry diagnostic checks."
    ],
    industriesServed: [
      "Any active cold room installation",
      "Hospitals",
      "Food processing centers"
    ]
  },
  {
    title: "Subsidy Assistant",
    desc: "Interactive eligibility checks, DPR dossier mapping, and government grant advisory (NHB/NABARD).",
    image: "/images/subsidy_assistant.png",
    slug: "subsidy-assistant",
    icon: "Calculator",
    temperatureRange: "Eligibility & DPR Mapping",
    technicalSpecifications: [
      "DPR Dossiers: Complete dossier mapping matching NHB guidelines.",
      "Subsidy Auditing: Capital subsidy checkups & project estimation math."
    ],
    industriesServed: [
      "FPO Cooperatives",
      "Agri Warehouses",
      "Cold storage investors"
    ]
  }
];

const defaultProjects = [
  {
    title: "Large-Scale Dairy Cold Warehouse",
    location: "Pune, Maharashtra",
    category: "interiors",
    size: "500 MT Capacity",
    image: "/images/dairy_warehouse_storage.png",
    desc: "Rigged with pre-insulated heavy duty cam-lock panels and custom concrete floor slabs to support constant forklift operations.",
    clientName: "Pune Dairy Union",
    industry: "Dairy & Milk Products",
    capacity: "500 MT",
    temperatureRange: "2°C to 4°C",
    completionDate: "October 2025",
    projectPhotos: ["/images/puf_panels.png"]
  },
  {
    title: "Multi-Compressor Condensing Rack",
    location: "Nashik, Maharashtra",
    category: "machinery",
    size: "Multi-Scroll 120 HP",
    image: "/images/compressors.png",
    desc: "Centralized parallel rack system delivering massive cooling loads with step-by-step digital scroll motor modulation.",
    clientName: "Nashik Agro Cold Chain",
    industry: "Fruits & Vegetables",
    capacity: "120 HP Multi-Scroll",
    temperatureRange: "-5°C to +8°C",
    completionDate: "November 2025",
    projectPhotos: ["/images/refrigeration_system.png"]
  },
  {
    title: "Fast-cycle Shock Meat Blast Freezer",
    location: "Aurangabad, Maharashtra",
    category: "execution",
    size: "10 MT Batch",
    image: "/images/meat_blast_freezer.png",
    desc: "Achieves rapid cooling from +70°C down to severe sub-zero -18°C in under 90 minutes to preserve food cell texture.",
    clientName: "Marathwada Meat Exporters",
    industry: "Meat & Poultry",
    capacity: "10 MT per batch",
    temperatureRange: "-35°C to -18°C",
    completionDate: "December 2025",
    projectPhotos: ["/images/blast_chiller.png"]
  },
  {
    title: "Deep Freezer Room Assembly",
    location: "Hyderabad, Telangana",
    category: "interiors",
    size: "-25°C Sub-Zero Hold",
    image: "/images/deep_freezer_room.png",
    desc: "Equipped with severe low-temperature air drop pressure relief valves and pre-insulated anti-frost floor grids.",
    clientName: "Hyderabad Seafood Imports",
    industry: "Seafood & Fish",
    capacity: "150 MT",
    temperatureRange: "-25°C to -18°C",
    completionDate: "December 2025",
    projectPhotos: []
  },
  {
    title: "Integrated Electrical PLC Control Panel",
    location: "Pune, Maharashtra",
    category: "machinery",
    size: "IP65 Weatherproof",
    image: "/images/control_panel_unit.png",
    desc: "Features interactive touch controls, high-voltage phase sequence selectors, and real-time remote cloud telemetry integrations.",
    clientName: "ThermoVault Engineering",
    industry: "Industrial Automation",
    capacity: "Custom Control Panel",
    temperatureRange: "N/A",
    completionDate: "October 2025",
    projectPhotos: []
  },
  {
    title: "Dairy Processing & Chilling Plant",
    location: "Anand, Gujarat",
    category: "interiors",
    size: "20,000 LPD Chilling",
    image: "/images/milk_chilling_room.png",
    desc: "Raw milk holding cold rooms designed with integrated SS-304 food-grade sanitization washdowns.",
    clientName: "Anand Cooperative Dairy",
    industry: "Dairy & Milk Products",
    capacity: "20,000 LPD",
    temperatureRange: "2°C to 4°C",
    completionDate: "September 2025",
    projectPhotos: []
  },
  {
    title: "Dual-Discharge Ceiling Air Evaporator",
    location: "Kolhapur, Maharashtra",
    category: "machinery",
    size: "Heavy Duty Finned",
    image: "/images/evaporator.png",
    desc: "High velocity evaporator coils using standard hot gas defrost bypass circuits to eliminate operational ice blockages.",
    clientName: "Kolhapur Cold Storage",
    industry: "Dairy & Agro",
    capacity: "Heavy Duty Coils",
    temperatureRange: "-10°C to +5°C",
    completionDate: "November 2025",
    projectPhotos: []
  },
  {
    title: "Frozen Prawn Storage Hold",
    location: "Ratnagiri, Maharashtra",
    category: "execution",
    size: "-25°C Blast-Locked",
    image: "/images/prawn_storage.png",
    desc: "Sub-zero storage of export-grade catches featuring airtight insulated panels and dual-evaporator cooling grids.",
    clientName: "Konkan Marine Foods",
    industry: "Seafood & Fish",
    capacity: "100 MT",
    temperatureRange: "-25°C",
    completionDate: "December 2025",
    projectPhotos: []
  },
  {
    title: "Controlled Atmosphere Banana Ripening Room",
    location: "Solapur, Maharashtra",
    category: "execution",
    size: "40 MT Capacity",
    image: "/images/ripening_chamber.png",
    desc: "Uniform ripening chambers utilizing automatic ethylene gas dosing selectors, carbon dioxide venting controls, and PLC curves.",
    clientName: "Solapur Fruit Growers FPO",
    industry: "Fruits & Vegetables",
    capacity: "40 MT",
    temperatureRange: "14°C to 18°C",
    completionDate: "October 2025",
    projectPhotos: []
  },
  {
    title: "Dairy Product Cold Storage",
    location: "Bangalore, Karnataka",
    category: "interiors",
    size: "Paneer & Curd Rooms",
    image: "/images/dairy_product_cold_room.png",
    desc: "Medium temperature cold room optimized for packing, curing, and storage of high-velocity fresh milk derivatives.",
    clientName: "Karnataka Milk Federation",
    industry: "Dairy & Milk Products",
    capacity: "50 MT",
    temperatureRange: "2°C to 4°C",
    completionDate: "November 2025",
    projectPhotos: []
  },
  {
    title: "Heavy Industrial Flake Ice Machine",
    location: "Chennai, Tamil Nadu",
    category: "machinery",
    size: "15 TPD Output",
    image: "/images/ice_flake_machine.png",
    desc: "Vertical freezing ice drums delivering dry, highly sub-cooled ice flakes for seaport storage and transport boxes.",
    clientName: "Chennai Seaport Fisheries",
    industry: "Seafood & Fish",
    capacity: "15 Tons Per Day",
    temperatureRange: "-5°C (Ice)",
    completionDate: "December 2025",
    projectPhotos: []
  },
  {
    title: "Heavy Sliding Door Cold Room Assembly",
    location: "Indore, Madhya Pradesh",
    category: "execution",
    size: "Airtight Seal",
    image: "/images/cold_room_door.png",
    desc: "Equipped with severe low-temp gasket heating cables, heavy duty lock latches, and integrated internal safety release buttons.",
    clientName: "Indore Frozen Logistics",
    industry: "Logistics",
    capacity: "Sliding Door Assembly",
    temperatureRange: "-25°C to +5°C",
    completionDate: "November 2025",
    projectPhotos: []
  },
  {
    title: "On-Site Telemetry Calibration & AMC Checks",
    location: "Mumbai, Maharashtra",
    category: "execution",
    size: "AMC Support",
    image: "/images/technician.png",
    desc: "Preventative diagnostics checking oil levels, suction lines, suction gas superheat, and wireless telemetry signals.",
    clientName: "Metro Hospital Cold Storage",
    industry: "Healthcare / Pharmaceuticals",
    capacity: "AMC Support",
    temperatureRange: "N/A",
    completionDate: "Ongoing Service",
    projectPhotos: []
  }
];

const defaultFaqs = [
  {
    q: "What is the minimum cold room size you install?",
    a: "Our standard modular enclosures start from 8' x 8' x 8' (approx. 3 MT storage capacity). We can customize panel dimensions for smaller laboratory clean spaces as well."
  },
  {
    q: "How long does the installation process take?",
    a: "Standard walk-in chambers are assembled in 7 to 10 working days once the civil level floor is ready. Large multi-chamber cold storage warehouses take 3 to 5 weeks."
  },
  {
    q: "Do you provide AMC services outside Maharashtra?",
    a: "Yes, we support active installations across adjacent states with dedicated service engineers. We also provide remote telemetry diagnostics for real-time monitoring."
  },
  {
    q: "Can I apply for government subsidies on my project?",
    a: "Yes. ThermoVault structures are engineered to meet NHB (National Horticulture Mission) and NABARD criteria, qualifying for back-ended capital subsidies up to 35%."
  },
  {
    q: "What refrigerant gases do your condensing plants use?",
    a: "We design plants using eco-compliant, non-ozone depleting refrigerants such as R404A, R134a, and R448A to ensure optimal cooling performance and compliance."
  }
];

const defaultTestimonials = [
  {
    name: "Suresh Yadav",
    company: "Dairy & Milk Processing Plant, Pune",
    rating: 5,
    testimonial: "ThermoVault installed a state-of-the-art milk chilling and cold storage system for our 20,000 LPD dairy plant. The SS-304 food-grade panels and integrated washdown system exceeded every expectation. Our milk freshness window increased by 3 days.",
    photo: "/images/logo.png"
  },
  {
    name: "Priya Iyer",
    company: "Pharma Logistics, Chennai",
    rating: 5,
    testimonial: "We needed strict temperature-controlled storage for our pharmaceutical products at 2°C to 8°C. ThermoVault delivered a validated cold room with digital monitoring and alarm systems. Regulatory audits have been smooth ever since.",
    photo: "/images/logo.png"
  },
  {
    name: "Mohammed Shaikh",
    company: "Seafood Export House, Ratnagiri",
    rating: 5,
    testimonial: "Our blast freezer and -25°C frozen prawn storage facility was designed and executed by ThermoVault within 6 weeks. The dual evaporator grid and airtight insulated panels maintain perfect sub-zero conditions for our export-grade catch.",
    photo: "/images/logo.png"
  },
  {
    name: "Ramesh Patil",
    company: "Agro Cold Chain Operator, Nashik",
    rating: 5,
    testimonial: "ThermoVault guided us through the entire NHB subsidy process and helped us get a 35% back-ended capital grant on our 500 MT horticulture cold store. The project was completed on schedule and within budget. Highly recommended!",
    photo: "/images/logo.png"
  }
];



function cleanMongoDoc(doc: any) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return rest;
}

export async function GET() {
  try {
    const { db } = await connectToDatabase();

    // Self-seeding check for missing services
    let services = (await db.collection("services").find({}).toArray()).map(cleanMongoDoc);
    if (services.length < 9) {
      const existingSlugs = new Set(services.map((s: any) => s.slug));
      const toInsert = defaultServices.filter(s => !existingSlugs.has(s.slug));
      if (toInsert.length > 0) {
        await db.collection("services").insertMany(toInsert);
        // Reload services from database after seeding
        services = (await db.collection("services").find({}).toArray()).map(cleanMongoDoc);
      }
    }

    const blogs = (await db.collection("blogs").find({}).toArray()).map(cleanMongoDoc);

    // Self-seeding check for missing projects
    let projects = (await db.collection("projects").find({}).toArray()).map(cleanMongoDoc);
    if (projects.length < 13) {
      const existingTitles = new Set(projects.map((p: any) => p.title.trim().toLowerCase()));
      const toInsert = defaultProjects.filter(p => !existingTitles.has(p.title.trim().toLowerCase()));
      if (toInsert.length > 0) {
        await db.collection("projects").insertMany(toInsert);
        projects = (await db.collection("projects").find({}).toArray()).map(cleanMongoDoc);
      }
    }
    
    const pagesDoc = await db.collection("pages").findOne({ _id: "pages_data" as any });
    const pages = pagesDoc ? cleanMongoDoc(pagesDoc) : defaultPages;

    const tracker = (await db.collection("tracker").find({}).toArray()).map(cleanMongoDoc);
    const leads = (await db.collection("leads").find({}).sort({ date: -1 }).toArray()).map(cleanMongoDoc);
    
    // Self-seeding check for missing faqs
    let faqs = (await db.collection("faqs").find({}).toArray()).map(cleanMongoDoc);
    if (faqs.length === 0) {
      await db.collection("faqs").insertMany(defaultFaqs);
      faqs = (await db.collection("faqs").find({}).toArray()).map(cleanMongoDoc);
    }

    // Self-seeding check for missing testimonials
    let testimonials = (await db.collection("testimonials").find({}).toArray()).map(cleanMongoDoc);
    if (testimonials.length === 0) {
      await db.collection("testimonials").insertMany(defaultTestimonials);
      testimonials = (await db.collection("testimonials").find({}).toArray()).map(cleanMongoDoc);
    }

    
    const seoDoc = await db.collection("seo").findOne({ _id: "seo_data" as any });
    const seo = seoDoc ? cleanMongoDoc(seoDoc) : {};

    return NextResponse.json({
      success: true,
      data: {
        blogs,
        services,
        projects,
        pages,
        tracker,
        leads,
        faqs,
        testimonials,
        seo,
      },
    });
  } catch (err: any) {
    console.error("GET admin dashboard error:", err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, data } = body;

    if (!action) {
      return NextResponse.json(
        { success: false, error: "Action is required" },
        { status: 400 }
      );
    }

    const { db } = await connectToDatabase();
    let success = false;

    // Helper to clean array of items before bulk insertion
    const cleanArray = (arr: any[]) => {
      if (!Array.isArray(arr)) return [];
      return arr.map(cleanMongoDoc);
    };

    switch (action) {
      case "save_blogs":
        await db.collection("blogs").deleteMany({});
        if (data && data.length > 0) {
          await db.collection("blogs").insertMany(cleanArray(data));
        }
        success = true;
        break;
      case "save_services":
        await db.collection("services").deleteMany({});
        if (data && data.length > 0) {
          await db.collection("services").insertMany(cleanArray(data));
        }
        success = true;
        break;
      case "save_projects":
        await db.collection("projects").deleteMany({});
        if (data && data.length > 0) {
          await db.collection("projects").insertMany(cleanArray(data));
        }
        success = true;
        break;
      case "save_pages":
        const cleanPagesData = cleanMongoDoc(data);
        await db.collection("pages").updateOne(
          { _id: "pages_data" as any },
          { $set: cleanPagesData },
          { upsert: true }
        );
        success = true;
        break;
      case "save_tracker":
        // Send email notifications to clients if their project milestones have updated
        if (data && data.length > 0) {
          await notifyClientsOnTrackerUpdate(data, db);
        }
        await db.collection("tracker").deleteMany({});
        if (data && data.length > 0) {
          await db.collection("tracker").insertMany(cleanArray(data));
        }
        success = true;
        break;
      case "send_client_update":
        {
          const { project, customMessage } = data || {};
          if (!project || !project.clientEmail) {
            return NextResponse.json(
              { success: false, error: "Project and Client Email are required" },
              { status: 400 }
            );
          }
          
          const { generateProjectProgressPDF } = require("@/utils/pdfGenerator");
          const progressPdfBuffer = await generateProjectProgressPDF(project, customMessage);
          
          const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || "smtpout.secureserver.net",
            port: parseInt(process.env.SMTP_PORT || "465"),
            secure: true,
            auth: {
              user: process.env.SMTP_USER || "info@thermovaultsystems.com",
              pass: process.env.SMTP_PASS || "9325372062@963",
            },
            tls: {
              rejectUnauthorized: false
            }
          });

          let milestoneRows = "";
          const milestones = project.milestones || [];
          milestones.forEach((m: any, idx: number) => {
            let statusBadge = "";
            let rowStyle = "";
            if (m.status === "completed") {
              statusBadge = `<span style="background-color: #d1fae5; color: #065f46; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; border: 1px solid #a7f3d0;">✓ Completed</span>`;
              rowStyle = "background-color: #f0fdf4;";
            } else if (m.status === "current") {
              statusBadge = `<span style="background-color: #dbeafe; color: #1e40af; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; border: 1px solid #bfdbfe;">⚡ In Progress</span>`;
              rowStyle = "background-color: #eff6ff; font-weight: bold;";
            } else {
              statusBadge = `<span style="background-color: #f1f5f9; color: #475569; padding: 4px 8px; border-radius: 4px; font-size: 11px; border: 1px solid #e2e8f0;">Upcoming</span>`;
              rowStyle = "color: #94a3b8;";
            }

            milestoneRows += `
              <tr style="${rowStyle} border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 12px; font-family: monospace; font-size: 13px; text-align: center;">Phase ${idx + 1}</td>
                <td style="padding: 12px; font-size: 13px;">
                  <div style="font-weight: bold; color: #0c2340;">${m.title}</div>
                  <div style="font-size: 11px; margin-top: 4px; line-height: 1.4; color: #475569;">${m.description}</div>
                </td>
                <td style="padding: 12px; font-size: 12px; font-family: monospace; color: #334155;">${m.date}</td>
                <td style="padding: 12px; text-align: center;">${statusBadge}</td>
              </tr>
            `;
          });

          const htmlMailContent = `
            <div style="font-family: Arial, sans-serif; max-width: 650px; margin: 0 auto; padding: 25px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
              <div style="text-align: center; border-bottom: 2px solid #3b82f6; padding-bottom: 15px; margin-bottom: 20px;">
                <h2 style="color: #0c2340; margin: 0; font-size: 20px;">THERMOVAULT SYSTEMS</h2>
                <p style="color: #64748b; font-size: 12px; margin: 5px 0 0 0;">Project Progress Report Dispatch</p>
              </div>
              
              <p style="color: #334155; font-size: 14px; line-height: 1.5;">
                Dear ${project.clientName || "Client"},
              </p>
              <p style="color: #334155; font-size: 14px; line-height: 1.5;">
                Please find attached the official project progress report and detailed milestone breakdown for your project: <strong style="color: #0c2340;">${project.name}</strong>.
              </p>
              
              ${customMessage ? `
              <div style="margin: 20px 0; padding: 15px; border-left: 4px solid #3b82f6; background-color: #f8fafc; font-size: 13px; color: #1e293b; line-height: 1.5;">
                <strong style="color: #0c2340; display: block; margin-bottom: 6px;">Advisors' Status Remarks:</strong>
                ${customMessage.replace(/\n/g, "<br>")}
              </div>
              ` : ""}

              <h3 style="color: #0c2340; font-size: 13px; margin-top: 25px; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px;">Milestone Status Table</h3>
              <table cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse; border: 1px solid #cbd5e1; margin-top: 10px; font-family: sans-serif;">
                <thead>
                  <tr style="background-color: #0c2340; color: #ffffff; text-align: left; font-size: 12px;">
                    <th style="padding: 12px; width: 15%; text-align: center;">Phase</th>
                    <th style="padding: 12px; width: 50%;">Milestone Details</th>
                    <th style="padding: 12px; width: 15%;">Target Date</th>
                    <th style="padding: 12px; width: 20%; text-align: center;">Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${milestoneRows}
                </tbody>
              </table>

              <div style="margin-top: 25px; padding: 15px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 12px; color: #475569; line-height: 1.5;">
                <strong>Attachment:</strong> We have attached the official PDF progress report matching NABARD/NHB capital guidelines to this email for your compliance archives.
              </div>

              <div style="margin-top: 35px; border-top: 1px solid #e2e8f0; padding-top: 15px; text-align: center; font-size: 11px; color: #94a3b8;">
                <p style="margin: 0; font-weight: bold; color: #64748b;">ThermoVault Systems Private Limited</p>
                <p style="margin: 5px 0 0 0;">Gate No. 1051, Shop No. 05, Shikrapur, Pune - 412208</p>
                <p style="margin: 3px 0 0 0;">info@thermovaultsystems.com | +91 80550 10620</p>
              </div>
            </div>
          `;

          const mailOptions = {
            from: `"ThermoVault Systems" <info@thermovaultsystems.com>`,
            to: project.clientEmail,
            subject: `[Progress Report] ${project.name} - Detailed Project Milestones`,
            html: htmlMailContent,
            attachments: [
              {
                filename: `${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "_")}_progress_report.pdf`,
                content: progressPdfBuffer,
                contentType: "application/pdf"
              }
            ]
          };

          await transporter.sendMail(mailOptions);
          success = true;
        }
        break;
      case "save_leads":
        if (Array.isArray(data)) {
          // Upsert current list one by one to avoid overwriting concurrent website inquiries
          for (const lead of data) {
            const cleanedLead = cleanMongoDoc(lead);
            await db.collection("leads").updateOne(
              { id: lead.id },
              { $set: cleanedLead },
              { upsert: true }
            );
          }
          // Remove deleted leads
          const leadIds = data.map((l: any) => l.id);
          await db.collection("leads").deleteMany({ id: { $nin: leadIds } });
        }
        success = true;
        break;
      case "save_faqs":
        await db.collection("faqs").deleteMany({});
        if (data && data.length > 0) {
          await db.collection("faqs").insertMany(cleanArray(data));
        }
        success = true;
        break;
      case "save_testimonials":
        await db.collection("testimonials").deleteMany({});
        if (data && data.length > 0) {
          await db.collection("testimonials").insertMany(cleanArray(data));
        }
        success = true;
        break;
      case "save_seo":
        const cleanSeoData = cleanMongoDoc(data);
        await db.collection("seo").updateOne(
          { _id: "seo_data" as any },
          { $set: cleanSeoData },
          { upsert: true }
        );
        success = true;
        break;
      default:
        return NextResponse.json(
          { success: false, error: `Invalid action: ${action}` },
          { status: 400 }
        );
    }

    if (success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json(
        { success: false, error: "Failed to write database collection" },
        { status: 500 }
      );
    }
  } catch (err: any) {
    console.error("POST admin dashboard error:", err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
