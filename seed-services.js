const fs = require('fs');
const path = require('path');
const { MongoClient } = require('mongodb');

// 1. Manually parse .env.local to load configuration
const envPath = path.join(__dirname, '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const parts = trimmed.split('=');
    if (parts.length > 1) {
      const key = parts[0].trim();
      const val = parts.slice(1).join('=').trim();
      process.env[key] = val;
    }
  });
  console.log('Loaded configurations from .env.local');
}

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://thermovaultsystems_db_user:eYv8RoaF7wPJmCF0@thermovautsystem.ecodna8.mongodb.net/?appName=thermovautsystem";
const MONGODB_DB = "thermovault";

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

async function seed() {
  console.log('Connecting to MongoDB...');
  let client;
  try {
    client = new MongoClient(MONGODB_URI, {
      connectTimeoutMS: 5000,
      serverSelectionTimeoutMS: 5000,
    });
    await client.connect();
    const db = client.db(MONGODB_DB);
    const collection = db.collection('services');

    console.log('Checking existing services in MongoDB...');
    const existing = await collection.find({}).toArray();
    const existingSlugs = new Set(existing.map(s => s.slug));

    const toInsert = defaultServices.filter(s => !existingSlugs.has(s.slug));

    if (toInsert.length > 0) {
      console.log(`Inserting ${toInsert.length} default services into MongoDB...`);
      await collection.insertMany(toInsert);
      console.log('Seeded MongoDB successfully.');
    } else {
      console.log('All default services are already present in MongoDB.');
    }
  } catch (err) {
    console.warn('Could not seed MongoDB. Make sure credentials are correct or IP is whitelisted.', err.message);
  } finally {
    if (client) await client.close();
  }

  // 2. Also seed the local mock JSON database
  const mockPath = path.join(__dirname, 'src', 'data', 'services.json');
  try {
    let mockData = [];
    if (fs.existsSync(mockPath)) {
      const content = fs.readFileSync(mockPath, 'utf8');
      if (content.trim()) {
        mockData = JSON.parse(content);
      }
    }
    const mockSlugs = new Set(mockData.map(s => s.slug));
    const toInsertMock = defaultServices.filter(s => !mockSlugs.has(s.slug));

    if (toInsertMock.length > 0) {
      mockData.push(...toInsertMock);
      fs.mkdirSync(path.dirname(mockPath), { recursive: true });
      fs.writeFileSync(mockPath, JSON.stringify(mockData, null, 2), 'utf8');
      console.log(`Seeded local mock JSON database (${mockPath}) successfully.`);
    } else {
      console.log('All default services already exist in mock JSON database.');
    }
  } catch (err) {
    console.error('Failed to seed local mock JSON database:', err.message);
  }
}

seed();
