import { FaqItem, ServiceFaqMap, FaqSchemaLD } from "@/types/faq";

export const SERVICE_FAQS: ServiceFaqMap = {
  "mushroom-saffron-cultivation": [
    {
      id: "msc-01",
      topic: "installation",
      q: "What civil and electrical setup is required before installing a mushroom or saffron cultivation chamber?",
      a: "Installing an automated mushroom or saffron cultivation chamber requires a level concrete sub-floor coated with antimicrobial epoxy resin and a dedicated 3-phase electrical power supply with steady voltage control. Room entry points must accommodate cam-locked PUF wall panel erection. Our engineering team installs sealed drainage channelling, pressurized water feed pipes for ultrasonic humidification units, and insulated wall penetrations for HEPA fresh air ducting. Complete site commissioning typically takes seven to twelve working days once civil baseline work is verified."
    },
    {
      id: "msc-02",
      topic: "capacity",
      q: "How do you calculate substrate tray capacity and vertical racking density for high-yield indoor farming?",
      a: "Substrate tray capacity is calculated based on internal volumetric dimensions, structural load limits of food-grade SS304 vertical racks, and specific crop airflow clearances. For saffron, vertical tray spacing is optimized at 250mm to 300mm to ensure uniform light coverage and micro-climate circulation. For button and oyster mushrooms, vertical rack layouts support up to six tiers of growing bags or casing trays, achieving maximum crop yield density per square metre while maintaining laminar air delivery across every bed."
    },
    {
      id: "msc-03",
      topic: "electricity_consumption",
      q: "What is the typical daily kWh electricity consumption for a 1,000 sq ft climate-controlled grow room?",
      a: "A 1,000 square foot mushroom or saffron growing chamber operating with high-efficiency inverter compressor units, variable-speed EC circulation fans, and LED spectrum lighting consumes approximately 85 to 130 kWh daily. Actual energy consumption fluctuates depending on the crop phase, such as high-cooling spawn run versus lower-temperature fruiting phases. Incorporating 120mm core PUF insulation and automated fresh air heat recovery ventilators reduces daily electrical power consumption by up to 28 percent compared to standard AC plants."
    },
    {
      id: "msc-04",
      topic: "operating_cost",
      q: "How do high-efficiency EC fans and ultrasonic humidifiers lower monthly operating costs in cultivation facilities?",
      a: "Electronically commutated (EC) circulation fans consume up to 50 percent less electrical power than conventional AC motor blowers while allowing micro-stepped speed modulation via PLC controllers. Ultrasonic humidification systems atomise water droplets down to 1–5 microns without generating parasitic heat load, unlike steam boiler units. This lowers the thermal heat gain inside the growing chamber, directly reducing refrigeration compressor cycles and cutting monthly utility running costs significantly for commercial growers."
    },
    {
      id: "msc-05",
      topic: "customisation",
      q: "Can growth chambers be customised for dual-crop cycles switching between saffron flowering and mushroom fruiting?",
      a: "Yes, ThermoVault grow chambers feature multi-recipe digital PLC controllers programmed for dynamic micro-climate transitions. Operators can switch environmental parameters from high-humidity (85–95% RH) mushroom fruiting profiles at 16°C to controlled dry-sprouting saffron corm cycles requiring 18°C–22°C with tailored blue-red LED spectrum wavelengths. Structural customisation includes adjustable SS304 shelf tiers, modular air ducting, and programmable automated CO2 flushing routines tailored for specific crop cycles."
    },
    {
      id: "msc-06",
      topic: "subsidies",
      q: "What government subsidies are available under MIDH and NHB for indoor saffron and mushroom cold-chain infrastructure?",
      a: "Commercial indoor mushroom and saffron cultivation projects qualify for substantial back-ended capital subsidies under the Mission for Integrated Development of Horticulture (MIDH) and National Horticulture Board (NHB) schemes. Financial assistance covers between 35 percent and 50 percent of eligible capital expenditure on thermal chamber structures, HVAC machinery, and automation controls. ThermoVault provides bankable Detailed Project Reports (DPR) and technical vetting compliance certificates required for expedited subsidy clearance."
    },
    {
      id: "msc-07",
      topic: "roi",
      q: "What is the expected payback period and return on investment for an automated climate cultivation chamber?",
      a: "Commercial cultivation operators typically achieve full capital investment payback within 18 to 28 months. Controlled climate precision eliminates crop loss caused by outdoor weather variations, increases crop harvest yields per square metre by 30 to 45 percent, and enables year-round production cycles independent of natural seasons. Premium farm-gate pricing for high-grade saffron threads and specialty mushrooms delivers robust profit margins that rapidly offset initial equipment and civil installation costs."
    },
    {
      id: "msc-08",
      topic: "maintenance",
      q: "What routine preventive maintenance is required to keep HEPA air filtration and humidity nozzles sterile?",
      a: "Preventive maintenance should be conducted on a monthly and quarterly schedule. Monthly routines include inspecting ultrasonic transducer plates, descaling water misting nozzles, and checking differential pressure across HEPA filter stages. Quarterly servicing covers compressor oil analysis, refrigerant pressure checks, recalibration of CO2 infrared sensors, and thorough sanitisation of internal SS304 grow racks with non-corrosive biocide solutions to prevent bacterial contamination."
    },
    {
      id: "msc-09",
      topic: "warranty",
      q: "What warranty and expected lifespan apply to ThermoVault cultivation chamber panels and micro-climate HVAC plants?",
      a: "ThermoVault provides a comprehensive 24-month OEM warranty on all refrigeration compressors, PLC micro-controllers, and motorized dampers, paired with a 10-year warranty against delamination on cam-locked PUF wall panels. With regular preventive servicing, our structural enclosures maintain an operational lifespan exceeding 20 years, while compressor condensing machinery provides reliable continuous duty for 12 to 15 years before major overhaul is required."
    },
    {
      id: "msc-10",
      topic: "support",
      q: "What on-site technical support and service coverage do you provide across regional agricultural hubs?",
      a: "ThermoVault maintains dedicated regional service engineering teams stationed across major MIDC industrial hubs and agricultural belts, including Pune, Chakan, Nashik, Talegaon, and Gujarat. We guarantee an on-site emergency response within 4 hours for critical climate plant breakdowns. Furthermore, all cultivation chambers include integrated 24/7 IoT telemetry modules that monitor humidity, temperature, and CO2 parameters, providing predictive maintenance alerts to prevent crop damage."
    }
  ],

  "cold-storage": [
    {
      id: "cs-01",
      topic: "installation",
      q: "How quickly can modular PUF cold storage rooms be assembled on-site, and what floor preparation is needed?",
      a: "Standard walk-in modular cold storage enclosures are erected within five to ten working days following civil site readiness. The installation requires a level, dust-free concrete base slab treated with a vapour barrier membrane. For freezing temperatures below 0°C, under-floor ventilation piping or electric heating mats must be laid to prevent sub-soil frost heave. Prefabricated cam-locked PUF panels interlock rapidly, allowing swift assembly with minimal operational disruption to existing warehouse operations."
    },
    {
      id: "cs-02",
      topic: "capacity",
      q: "How do you determine the correct tonnage (TR) and cubic volume for bulk agricultural cold storage?",
      a: "Refrigeration capacity in Tonnes of Refrigeration (TR) is calculated by analyzing total product mass, daily loading rate, incoming harvest temperature, ambient heat gain through wall boundaries, and respiration heat of stored produce. For example, a 50 metric tonne cold room maintaining 2°C to 4°C typically requires a 7.5 TR to 10 TR condensing system. ThermoVault engineers perform computerized thermal load math to ensure balanced airflow distribution and accurate evaporator sizing."
    },
    {
      id: "cs-03",
      topic: "electricity_consumption",
      q: "What thermal insulation specifications prevent cooling loss and reduce daily energy consumption?",
      a: "ThermoVault utilizes high-density (40 kg/m³) continuous PUF panels with tongue-and-groove joint profiles and perimeter cam-locks, eliminating thermal bridging completely. Specifying 100mm to 120mm panel thickness for medium temperatures (+2°C to +8°C) and 150mm for deep freezing (-20°C) cuts heat infiltration dramatically. Combined with sub-cooling liquid line exchangers and digital electronic expansion valves, power consumption drops by 20 to 30 percent compared to basic cold stores."
    },
    {
      id: "cs-04",
      topic: "operating_cost",
      q: "What operational strategies help commercial cold store operators cut power bills during peak summer months?",
      a: "Operators can reduce monthly utility bills by implementing night-time thermal drawdown, installing fast-acting strip curtains or automated high-speed roll-up doors, and scheduling automatic evaporator defrost cycles during off-peak power tariffs. Utilizing intelligent PLC controllers with floating condensing pressure adjustments allows cooling compressors to operate at peak Coefficient of Performance (COP) during cooler ambient hours, slashing summer operational expenses by up to 25 percent."
    },
    {
      id: "cs-05",
      topic: "customisation",
      q: "Can modular cold storage units be expanded or partitioned into multi-temperature zones in the future?",
      a: "Yes, modular cam-locked PUF panel construction provides total design flexibility. Cold storage facilities can be easily unbolted, relocated, or expanded outward as storage inventory grows. Internal insulated partition walls with independent fan coil evaporators can be installed to divide a single enclosure into multi-temperature chambers, allowing simultaneous storage of fresh horticulture produce at +4°C alongside frozen inventory at -18°C within the same footprint."
    },
    {
      id: "cs-06",
      topic: "subsidies",
      q: "How does ThermoVault assist commercial cold storage developers in securing up to 50% NABARD capital grants?",
      a: "ThermoVault prepares comprehensive Detailed Project Reports (DPR) adhering strictly to National Horticulture Board (NHB), MIDH, and NABARD infrastructure guidelines. Our engineering dossiers include certified thermal calculations, structural blueprints, line item equipment quotes, and energy compliance documents. Qualified agricultural cooperatives, FPOs, and private enterprise investors can secure 35 to 50 percent back-ended capital subsidies on eligible cold store infrastructure investments, accelerating financial viability and project approval."
    },
    {
      id: "cs-07",
      topic: "roi",
      q: "How does investing in precision-engineered cold storage improve financial returns by reducing post-harvest spoilage?",
      a: "Commercial agricultural producers face up to 35 percent post-harvest produce spoilage without temperature control. Precision cold storage extends produce shelf life from days to months, enabling growers to bypass distress selling at harvest gluts and sell at off-season peak market rates. The resultant margin enhancement, combined with lower utility costs, delivers full investment payback within 24 to 36 months of operational deployment."
    },
    {
      id: "cs-08",
      topic: "maintenance",
      q: "What quarterly maintenance routines prevent thermal bridge leakage and compressor oil breakdown?",
      a: "Quarterly maintenance involves inspecting door gasket seals for tears, verifying perimeter heater tape functionality on freezer doors, and re-torquing cam-lock fasteners to prevent air infiltration. Mechanical servicing includes washing down air-cooled condenser coils, testing compressor oil acidity, inspecting filter-dryers, checking refrigerant moisture indicators, and verifying motor electrical current draw under full thermal load to prevent unscheduled refrigeration downtime and ensure continuous energy efficiency throughout peak storage seasons."
    },
    {
      id: "cs-09",
      topic: "warranty",
      q: "What warranties cover cam-locked PUF wall panels, door seals, and condensing units over their operational life?",
      a: "ThermoVault provides a 10-year structural warranty covering PUF panel core insulation against delamination and thermal decay, alongside a 2-year full replacement warranty on Bitzer and Copeland refrigeration compressors. Accessories including heavy-duty hinges, door handles, and magnetic gaskets carry a 12-month coverage plan. With scheduled annual maintenance, ThermoVault cold store structures deliver an operational service lifespan of 20 to 25 years."
    },
    {
      id: "cs-10",
      topic: "safety",
      q: "What safety features protect warehouse staff inside sub-zero cold rooms, and what emergency response SLA is offered?",
      a: "All ThermoVault cold rooms feature internal safety release door latches that operate manually even when locked externally, illuminated internal emergency stop buttons, floor anti-skid chequered plating, and person-entrapped audio-visual alarms linked to external telemetry. For operational support, ThermoVault guarantees a 4-hour on-site breakdown response SLA across industrial centers, backed by remote telemetry diagnostics for continuous plant monitoring, ensuring rapid technical resolution during critical system alerts."
    }
  ],

  "ripening-chambers": [
    {
      id: "rc-01",
      topic: "installation",
      q: "What site requirements and gas piping protocols are mandatory for installing commercial fruit ripening chambers?",
      a: "Installing a commercial fruit ripening chamber requires a well-ventilated, covered civil structure with level flooring, 3-phase electrical power, and dedicated stainless steel gas piping for ethylene injection. ThermoVault engineers install hermetically sealed PUF wall enclosures, gas-tight overhead sectional doors, automated CO2 exhaust ducting, and safety gas detection sensors. Site assembly and complete gas automation commissioning are concluded within eight to fourteen business days."
    },
    {
      id: "rc-02",
      topic: "capacity",
      q: "How many metric tonnes of bananas or mangoes can a multi-chamber fruit ripening facility process per cycle?",
      a: "ThermoVault ripening chambers are custom-sized for batch processing capacities ranging from 5 metric tonnes to 30 metric tonnes per room. A standard four-chamber facility can comfortably process 40 to 120 tonnes of bananas or mangoes per weekly rotation cycle. Palletized forced-air racking layouts ensure that air and ethylene gas flow uniformly through every crate, eliminating green spots and uneven ripening across all pallets."
    },
    {
      id: "rc-03",
      topic: "electricity_consumption",
      q: "How much electricity does an automated ethylene-dosed ripening chamber consume per 4-day ripening cycle?",
      a: "A standard 10 metric tonne ripening chamber operating on a 4-day banana ripening program consumes approximately 160 to 220 kWh of electricity across the full cycle. Energy draw peaks during the initial product pull-down phase from 30°C to 14°C, then drops significantly during the ethylene dosing and holding period. Variable-speed evaporator fan motors and high-efficiency scroll compressors minimize energy consumption throughout the cycle."
    },
    {
      id: "rc-04",
      topic: "operating_cost",
      q: "How do automated CO2 exhaust dampers and variable-speed fan controls minimise gas and power running costs?",
      a: "Ripening fruit releases metabolic carbon dioxide, which inhibits uniform color development if concentrations exceed 1 percent. ThermoVault automated CO2 exhaust dampers purge excess gas only when sensors detect threshold spikes, preventing unnecessary loss of conditioned cool air. Variable-speed EC fan controllers ramp down airflow once temperature equilibrium is reached, saving up to 30 percent in fan power consumption and minimizing daily operating expenditure."
    },
    {
      id: "rc-05",
      topic: "customisation",
      q: "Can ripening chambers be customized with multi-crop PLC programs for bananas, mangoes, papayas, and avocados?",
      a: "Yes, ThermoVault ripening chambers feature multi-crop digital PLC touch-screen panels with pre-programmed ripening curves for bananas, mangoes, papayas, avocados, and tomatoes. Users can adjust ethylene concentration (100–150 PPM), relative humidity (85–95%), pulse ventilation timing, and target pulp temperatures through customizable step-by-step ripening profiles to achieve precise skin color, firmness, and extended retail shelf-life requirements for diverse wholesale buyers seeking premium market-grade fruit condition and minimal post-harvest wastage."
    },
    {
      id: "rc-06",
      topic: "subsidies",
      q: "Are fruit ripening chambers eligible for National Horticulture Board (NHB) financial assistance schemes?",
      a: "Yes, modern organic ethylene fruit ripening chambers qualify for government capital grants under NHB and MIDH schemes. Subsidy funding covers up to 35 percent of project cost for general commercial entities and up to 50 percent for agricultural FPOs and grower cooperatives in designated states. ThermoVault delivers certified engineering layout schematics and technical DPR dossiers necessary for swift subsidy verification and banking clearance."
    },
    {
      id: "rc-07",
      topic: "roi",
      q: "What financial ROI can fruit wholesalers expect by shifting from chemical ripening to organic ethylene chambers?",
      a: "Transitioning from hazardous carbide ripening to organic ethylene chambers yields full investment payback within 14 to 22 months. Ethylene ripening produces vibrant, uniform peel color, superior sugar development, and extended retail shelf life. Wholesalers achieve zero chemical regulatory rejection, command a 15 to 25 percent premium price per box, and eliminate fruit weight loss caused by uncontrolled post-harvest dehydration during storage."
    },
    {
      id: "rc-08",
      topic: "maintenance",
      q: "How frequently should ethylene generators, CO2 sensors, and airflow distribution ducts be serviced and calibrated?",
      a: "Ethylene dosing nozzles, infrared CO2 sensors, and relative humidity probes should undergo calibration every six months to maintain dosing precision. Air distribution curtains, overhead fans, and evaporator coils require monthly cleaning to ensure unobstructed air velocity through fruit crates. Annual servicing includes compressor oil replacement, gas leak pressure checks, and door gasket sealing integrity verification to avoid ethylene gas leakage."
    },
    {
      id: "rc-09",
      topic: "warranty",
      q: "What warranty coverage applies to ethylene dosing units, sensors, and structural ripening enclosures?",
      a: "ThermoVault supplies a 24-month warranty on ethylene dosing controllers, gas sensors, PLC units, and refrigeration condensing equipment, alongside a 10-year structural warranty on insulated wall and ceiling panels. Emergency spare part kits, including replacement gas sensors and solenoid valves, are maintained across our regional service centers to ensure zero operational downtime during peak seasonal fruit harvests, enabling immediate field replacement without interrupting commercial processing schedules."
    },
    {
      id: "rc-10",
      topic: "support",
      q: "How does ThermoVault support ripening chamber operators during peak seasonal harvests across major fruit belts?",
      a: "During peak banana and mango harvest months, ThermoVault provides 24/7 dedicated telephone support and priority on-site technician dispatch within 4 hours across key agricultural belts including Solapur, Jalgaon, Ratnagiri, Chakan, and Gujarat. Optional remote telemetry modules monitor room temperature, humidity, and ethylene levels in real time, alerting our technical team instantly if parameter anomalies occur during active ripening, allowing proactive interventions before fruit quality is compromised."
    }
  ],

  "dairy-refrigeration": [
    {
      id: "dr-01",
      topic: "installation",
      q: "What is the installation protocol for bulk milk chillers (BMC) and rapid pasteurisation cold rooms at dairy centers?",
      a: "Dairy refrigeration plant installation requires a heavy reinforced concrete pad with slope-to-drain civil engineering, stainless steel sanitary process piping, and a dedicated 3-phase power supply with automated generator switchover. ThermoVault engineers assemble direct-expansion or ice-bank chilling units, plate heat exchangers (PHE), and sanitary cold storage rooms within ten to fifteen days, performing thorough pressure testing and CIP sanitation checks prior to handover."
    },
    {
      id: "dr-02",
      topic: "capacity",
      q: "What cooling capacity in Tonnes of Refrigeration (TR) is required to chill 10,000 litres of raw milk to 4°C?",
      a: "Rapidly chilling 10,000 litres of raw milk from incoming collection temperature (35°C) down to 4°C within a strict 3-hour window requires approximately 35 TR to 40 TR of refrigeration capacity. Utilizing an Ice Thermal Storage (ITS) system allows dairies to store thermal energy during off-peak hours using a smaller 15 TR compressor plant, significantly cutting peak electrical demand and capital equipment costs."
    },
    {
      id: "dr-03",
      topic: "electricity_consumption",
      q: "How do thermal energy storage (TES) and ice-bank systems lower power demand during peak milk collection hours?",
      a: "Thermal energy storage and ice-bank systems build a thick bank of ice around evaporator coils overnight when electricity tariffs are lowest. During peak morning and evening milk collection hours, ice-chilled water at 1°C is pumped through plate heat exchangers to cool raw milk instantly without running heavy compressors. This reduces peak electrical power demand by up to 60 percent and slashes overall utility charges."
    },
    {
      id: "dr-04",
      topic: "operating_cost",
      q: "What measures prevent thermal stress and reduce utility bills in continuous 24/7 dairy chilling operations?",
      a: "Continuous 24/7 dairy chilling plants minimize operating costs by incorporating multi-stage plate heat exchangers with milk-to-milk heat recovery, floating condensing pressure controls, and electronic expansion valves. Recovering waste condenser heat to pre-heat boiler feed water or CIP wash water cuts fuel and electricity costs across the entire processing facility, reducing overall operational expenditure by up to 22 percent while preventing compressor thermal stress."
    },
    {
      id: "dr-05",
      topic: "customisation",
      q: "Can dairy refrigeration plants be custom-engineered with food-grade SS316 contact surfaces and CIP washing systems?",
      a: "Yes, all ThermoVault dairy refrigeration components in contact with milk or sanitary process fluids are fabricated from certified food-grade SS316 stainless steel with internal mirror polishing (Ra < 0.8 µm). Custom configurations include integrated Clean-In-Place (CIP) spray ball loops, dual-pump recirculation circuits, automatic temperature logging, and sanitisation interlocks meeting strict FSSAI and international dairy compliance standards, ensuring complete microbiological safety and hassle-free regulatory facility audits."
    },
    {
      id: "dr-06",
      topic: "subsidies",
      q: "Are dairy refrigeration installations eligible for subsidies under the Animal Husbandry Infrastructure Development Fund (AHIDF)?",
      a: "Yes, dairy chilling, milk processing, and cold storage infrastructure investments qualify for financial assistance under the central government AHIDF scheme. Eligible private dairies, FPOs, and cooperatives receive a 3 percent interest subvention on bank loans along with credit guarantee coverage. ThermoVault provides accredited thermal engineering designs and DPR documentation to support successful loan and subsidy approval for regional dairy projects."
    },
    {
      id: "dr-07",
      topic: "roi",
      q: "How does rapid chilling increase profit margins by eliminating milk souring and milk fat degradation?",
      a: "Rapid chilling of raw milk to below 4°C within two hours of milking halts bacterial multiplication instantly, preserving acidity levels and preventing milk spoilage. By maintaining premium raw milk quality, dairy operators eliminate batch rejection losses at processing plants, secure quality-based price bonuses, and extend finished product shelf life, recovering their complete chilling machinery investment within 12 to 20 months."
    },
    {
      id: "dr-08",
      topic: "maintenance",
      q: "What routine preventive maintenance prevents lactic scale accumulation and condenser coil fouling in dairy plants?",
      a: "Preventive servicing includes bi-weekly chemical descaling of plate heat exchangers to eliminate milk stone and calcium deposits, monthly inspections of agitator motor seals, and quarterly washdowns of air-cooled condenser fins. Ammonia or Freon refrigerant leak checks, compressor oil acidity testing, and glycol concentration checks are performed quarterly to maintain maximum thermal transfer efficiency and prevent unexpected plant downtime during heavy morning and evening raw milk collection cycles."
    },
    {
      id: "dr-09",
      topic: "warranty",
      q: "What operational lifespan can dairy cooperatives expect from heavy-duty semi-hermetic compressor units?",
      a: "ThermoVault equips dairy cooling plants with industrial-grade Bitzer or Frascold semi-hermetic compressors carrying a 24-month factory warranty. SS316 plate heat exchangers and insulated cold storage rooms are backed by a 10-year structural warranty. Under continuous commercial operating conditions with scheduled preventive servicing, our heavy-duty dairy chilling machinery delivers a reliable service life of 15 to 20 years, safeguarding long-term capital investment for regional milk processing operations."
    },
    {
      id: "dr-10",
      topic: "safety",
      q: "What safety containment systems are installed for dairy refrigeration plants, and where are service engineers stationed?",
      a: "ThermoVault dairy plants feature dual high-pressure safety cut-out switches, ammonia leak detection sensors with automated emergency water spray scrubbers, and mechanical safety relief valves. Dedicated ThermoVault dairy service engineers are stationed across key milk collection clusters including Chakan, Baramati, Kolhapur, Anand, and Nashik, offering a guaranteed 4-hour breakdown response SLA and 24/7 technical hotline support for processing plants operating in high-volume agricultural regions."
    }
  ],

  "industrial-refrigeration": [
    {
      id: "ir-01",
      topic: "installation",
      q: "What structural engineering considerations govern the installation of heavy industrial central refrigeration plants?",
      a: "Installing central industrial refrigeration plants involves rigorous structural engineering. The facility requires isolated concrete equipment foundations designed to absorb compressor dynamic vibrations, heavy-duty overhead pipe bridges for refrigerant lines, and dedicated machinery ventilation systems. ThermoVault manages structural steel erection, pressure vessel positioning, orbital pipe welding, and non-destructive testing (NDT), completing full plant commissioning within three to eight weeks under strict site quality management."
    },
    {
      id: "ir-02",
      topic: "capacity",
      q: "How are high-tonnage multi-stage industrial compressor racks sized for heavy chemical and food processing plants?",
      a: "Industrial cooling capacity is determined by combining multi-stage process heat extraction loads, raw material mass flow rates, exothermic reaction dynamics, and structural ambient heat gain. ThermoVault custom-engineers multi-stage screw and semi-hermetic compressor racks ranging from 50 TR to over 1,500 TR. Systems utilize economisers and liquid sub-coolers to deliver precise process cooling down to -45°C under continuous industrial duty without thermal overload."
    },
    {
      id: "ir-03",
      topic: "electricity_consumption",
      q: "How do variable frequency drives (VFD) and economiser sub-cooling circuits improve compressor energy efficiency?",
      a: "Variable frequency drives (VFD) continuously adjust compressor motor speed to match fluctuating plant cooling loads, avoiding power-hungry direct-on-line start cycles and improving part-load efficiency. Integrating economiser sub-cooling circuits boosts refrigeration capacity by 15 to 25 percent without increasing compressor displacement, raising the overall Coefficient of Performance (COP) and cutting plant energy consumption significantly during full production shifts and varying ambient weather conditions throughout the year."
    },
    {
      id: "ir-04",
      topic: "operating_cost",
      q: "What strategies minimize operational expenditures and water usage in evaporative condensing industrial systems?",
      a: "Evaporative condensers utilize latent heat of water evaporation to reject heat at lower condensing temperatures than dry air units, cutting compressor power draw by 18 to 22 percent. Installing automatic drift eliminators, automated blowdown water treatment systems, and variable-speed fan motors lowers chemical water treatment costs, prevents condenser tube scaling, and minimizes monthly water and power bills across continuous processing plants."
    },
    {
      id: "ir-05",
      topic: "customisation",
      q: "How are central industrial refrigeration systems tailored to handle corrosive chemical vapors or explosive atmospheres?",
      a: "For chemical and pharmaceutical plants, ThermoVault custom-builds explosion-proof refrigeration packages conforming to ATEX and Zone 1/Zone 2 hazardous area standards. Customisation includes flameproof electrical enclosures, intrinsically safe instrumentation, titanium or SS316L shell-and-tube heat exchangers, anti-corrosive coil coatings, and secondary glycol circuit isolation to prevent direct process fluid contact with primary refrigerants in sensitive chemical processing environments and classified hazardous factory zones."
    },
    {
      id: "ir-06",
      topic: "subsidies",
      q: "What government capital schemes and green industrial subsidies apply to energy-efficient industrial cooling upgrades?",
      a: "Industrial manufacturing plants replacing obsolete CFC/HCFC refrigerants with eco-friendly low-GWP refrigerants (such as R513A, R448A, or natural Ammonia R717) can access energy-efficiency capital subsidies and soft loans through BEE (Bureau of Energy Efficiency) and SIDBI schemes. Accelerated depreciation benefits (up to 40%) also apply to certified energy-efficient industrial chiller machinery, improving corporate tax efficiency and accelerating net project payback periods for industrial asset owners."
    },
    {
      id: "ir-07",
      topic: "roi",
      q: "What is the typical capital payback timeline when upgrading from legacy cooling systems to modern low-GWP plants?",
      a: "Upgrading from legacy, inefficient cooling plants to modern VFD-driven industrial refrigeration systems delivers complete capital payback within 22 to 36 months. Operational savings stem from a 25 to 35 percent reduction in electrical power consumption, reduced refrigerant top-up requirements, lower maintenance frequency, and elimination of unscheduled plant shutdown risks that cause expensive chemical batch losses, off-spec product rejects, and costly manufacturing downtime."
    },
    {
      id: "ir-08",
      topic: "maintenance",
      q: "What vibration testing, oil analysis, and tube descaling procedures are included in industrial plant servicing?",
      a: "Industrial preventive maintenance includes quarterly spectrographic oil analysis to detect bearing wear and moisture, vibration spectrum analysis on screw compressors to identify shaft misalignment, and eddy-current testing of heat exchanger tubes. Servicing also covers automated chemical descaling of condenser shells, recalibration of safety pressure relief valves, and leak tightness audits on main suction valves to prevent efficiency degradation and extend overall plant service life across heavy continuous duty operations."
    },
    {
      id: "ir-09",
      topic: "warranty",
      q: "What structural and mechanical warranties cover industrial chillers over their multi-decade operational lifespan?",
      a: "ThermoVault industrial central chillers carry a 24-month comprehensive mechanical warranty on screw compressors, pressure vessels, and PLC panels, along with a 5-year extended warranty option on main heat exchanger bundles. Built to industrial heavy-duty standards, our central refrigeration plants deliver an engineered operational lifespan exceeding 25 to 30 years under proper maintenance schedules and water quality management, outlasting conventional commercial HVAC packages by over a decade."
    },
    {
      id: "ir-10",
      topic: "safety",
      q: "How do automated safety cut-out switches and 24/7 telemetry systems protect industrial plants against catastrophic failure?",
      a: "ThermoVault industrial plants feature triple-redundant safety interlocks, including high/low pressure cut-outs, oil differential pressure switches, shell freeze-protection thermostats, and emergency refrigerant dump systems. Integrated 24/7 industrial IoT telemetry streams real-time operating metrics to our engineering monitoring desk, triggering automated emergency shutdown and technician dispatch if operating thresholds are breached during factory shifts, safeguarding operational personnel and critical chemical process inventory."
    }
  ],

  "warehouse-cooling": [
    {
      id: "wc-01",
      topic: "installation",
      q: "How do you install large-scale high-bay air handling units (AHU) without disrupting active warehouse logistics?",
      a: "High-bay warehouse cooling installations are executed using overhead structural crane lifts and modular roof-mounted packaged chillers or fabric air duct networks. ThermoVault schedules heavy installation work during non-peak warehouse shifts or weekends. Duct hanging, chilled water piping, and electrical drop installations are completed in phased zones, ensuring zero disruption to forklift traffic or daily order fulfillment operations across active logistics facilities."
    },
    {
      id: "wc-02",
      topic: "capacity",
      q: "How do thermal load calculations determine total airflow (CFM) and cooling tonnage for 50,000+ sq ft warehouses?",
      a: "Warehouse cooling capacity is calculated using 3D thermal heat gain modeling, incorporating roof solar irradiation, wall thermal transmittance, dock door opening frequencies, lighting heat, forklift battery heat, and internal pallet storage density. A 50,000 square foot logistics warehouse maintaining 20°C to 24°C typically requires 150 TR to 220 TR of cooling capacity delivering 60,000 to 90,000 CFM of conditioned airflow."
    },
    {
      id: "wc-03",
      topic: "electricity_consumption",
      q: "What is the power consumption difference between full-enclosure air conditioning and targeted spot cooling?",
      a: "Full-enclosure warehouse air conditioning conditions the entire vertical air volume up to the roof deck, resulting in high energy draw. Implementing targeted spot cooling or displacement ventilation focuses conditioned air strictly within the working zone (ground level up to 3 metres). This zone-focused approach reduces required cooling tonnage by 35 to 50 percent, cutting daily kWh electrical consumption substantially while keeping workers comfortable."
    },
    {
      id: "wc-04",
      topic: "operating_cost",
      q: "How do high-volume low-speed (HVLS) fans combined with chilled water loops minimize warehouse energy bills?",
      a: "Pairing high-volume low-speed (HVLS) ceiling fans with chilled water air handling units creates gentle, continuous air movement that eliminates thermal air stratification near high warehouse roofs. HVLS fans mix upper warm air with lower cool air, raising thermostat setpoints by 2°C to 3°C without compromising worker comfort or product temperature, cutting annual cooling electricity bills by 20 to 30 percent."
    },
    {
      id: "wc-05",
      topic: "customisation",
      q: "Can warehouse cooling systems be configured with flexible ducting and modular cooling zones for evolving inventory layouts?",
      a: "Yes, ThermoVault installs modular fabric air ducting systems with quick-zip connections and micro-perforated throw nozzles. Fabric ducting is lightweight, anti-microbial, and easily reconfigured or extended whenever warehouse rack layouts change. Multi-zone VAV dampers connected to centralized BMS panels allow independent temperature modulation across receiving docks, storage aisles, and value-added packing areas without major civil rework or structural modifications to existing warehouse ceiling trusses."
    },
    {
      id: "wc-06",
      topic: "subsidies",
      q: "Are logistics parks eligible for green building subsidies or energy-efficiency grants when installing warehouse cooling?",
      a: "Yes, logistics parks and commercial warehousing developers incorporating IGBC/LEED green building standards, high-SEER chilled water systems, and solar-integrated HVAC plants can access green technology capital incentives and concessional interest rates through SIDBI and state industrial development corporations. ThermoVault provides energy audit documentation and load verification required for green facility certification and financial rebate claims under state industrial energy conservation programs."
    },
    {
      id: "wc-07",
      topic: "roi",
      q: "How does maintaining controlled storage temperatures improve financial ROI by reducing inventory damage and labor turnover?",
      a: "Uncontrolled warehouse heat damages temperature-sensitive goods, causing packaging degradation, chocolate blooming, pharmaceutical spoilage, and electronic component failures. Controlled warehouse cooling eliminates inventory write-offs, while maintaining comfortable working temperatures (22°C–24°C) boosts picker productivity by 15 percent and reduces warehouse staff turnover, yielding full investment payback in 20 to 30 months of operation, enhancing overall warehouse profitability, product safety, and daily logistics operational efficiency."
    },
    {
      id: "wc-08",
      topic: "maintenance",
      q: "What maintenance schedule ensures air filters, fan belts, and chilled water coils remain free from dust accumulation?",
      a: "In high-traffic warehouse environments, air filter media should be inspected bi-weekly and replaced monthly to prevent static pressure drops. Quarterly maintenance includes washing down rooftop condenser coils, inspecting chilled water pump mechanical seals, checking fan belt tension, flushing drain pans, and calibrating wall-mounted temperature and humidity sensors to prevent airflow blockages and maintain optimal thermal comfort throughout high-bay storage zones."
    },
    {
      id: "wc-09",
      topic: "warranty",
      q: "What warranty terms apply to commercial rooftop packaged units, ductwork, and warehouse cooling towers?",
      a: "ThermoVault offers a 24-month comprehensive OEM warranty on rooftop packaged chillers, compressor motors, and water pumps, alongside a 5-year warranty on modular fabric air ducting and structural framework. Commercial cooling tower basins carry a 10-year anti-corrosion guarantee. Under standard industrial usage, warehouse cooling infrastructure delivers a service lifespan of 18 to 22 years, providing long-term reliability for commercial warehousing operators."
    },
    {
      id: "wc-10",
      topic: "support",
      q: "What response SLA does ThermoVault guarantee for large logistics warehouses across major MIDC supply chains?",
      a: "ThermoVault provides a guaranteed 4-hour on-site breakdown response SLA across major industrial supply chain hubs including Bhiwandi, Chakan, Talegaon, Panvel, and Pune MIDC. Our mobile service fleets carry critical replacement parts, including fan motors, contactors, and expansion valves, ensuring rapid resolution of warehouse climate failures to protect high-value inventory stocks and prevent heat-induced logistics supply chain disruptions across regional distribution centers."
    }
  ],

  "blast-freezer": [
    {
      id: "bf-01",
      topic: "installation",
      q: "What specialized floor insulation and structural foundations are mandatory for high-capacity blast freezers?",
      a: "Blast freezers operate at extreme sub-zero temperatures down to -40°C, requiring specialized civil foundations. Installation mandates a heavy reinforced concrete slab poured over high-density load-bearing extruded polystyrene (XPS) insulation board, a 0.5mm stainless steel vapour barrier, and automated electric floor heating grids to eliminate frost heave risks. Wall panels feature 150mm to 200mm thick PUF cores assembled with heavy-duty cam-locks within five to eight installation days."
    },
    {
      id: "bf-02",
      topic: "capacity",
      q: "What freezer capacity is needed to pull core product temperatures from +70°C down to -18°C in under 90 minutes?",
      a: "Freezing hot food products from +70°C down to -18°C within 90 minutes requires high thermal extraction rates. For a 1,000 kg batch loading capacity, the refrigeration plant must deliver approximately 25 TR to 35 TR of deep-freezing cooling duty operating at -45°C evaporating temperature. High-velocity axial fans deliver 25,000 to 40,000 CFM of high-static air velocity directly across product trolleys to achieve rapid core heat extraction."
    },
    {
      id: "bf-03",
      topic: "electricity_consumption",
      q: "What is the peak electrical power draw during a heavy blast freezing cycle, and how is demand managed?",
      a: "During the initial 30 minutes of a blast freezing cycle when thermal heat load is highest, a 30 TR blast freezer draws approximately 35 to 45 kW of electrical power. Once product core temperatures pass the latent heat phase (-1°C to -5°C), power draw drops by 30 percent. Soft-starter motor controllers and automated batch scheduling prevent electrical demand spikes on facility transformers."
    },
    {
      id: "bf-04",
      topic: "operating_cost",
      q: "How do automatic hot-gas defrost systems and dual-speed fan motors control daily running expenses?",
      a: "Traditional electric defrost heaters draw massive electrical power and add heat into the freezer box. ThermoVault blast freezers utilize automatic hot-gas defrosting, bypassing hot discharge refrigerant gas directly through evaporator coils to melt frost in under 12 minutes with zero extra power draw. Dual-speed EC fan motors drop to low speed between freezing batches, reducing overall daily operating expenses by up to 24 percent."
    },
    {
      id: "bf-05",
      topic: "customisation",
      q: "Can blast freezers be engineered as continuous tunnel freezers or batch trolley rooms for specific production lines?",
      a: "Yes, ThermoVault custom-engineers both batch trolley blast rooms and continuous IQF (Individually Quick Frozen) stainless steel belt tunnel freezers. Customisation options include variable-speed mesh conveyor belts, core food needle probes with automatic logging, multi-stage air distribution plenums, and floor-level ramp entries accommodating heavy stainless steel food processing trolleys for high-speed continuous production lines requiring uniform shock freezing and minimal product handling."
    },
    {
      id: "bf-06",
      topic: "subsidies",
      q: "What grant support does the Ministry of Food Processing Industries (MoFPI) provide for commercial blast freezer installations?",
      a: "Commercial food processing units, poultry slaughterhouses, and seafood exporters installing energy-efficient blast freezers can apply for capital grants under MoFPI PMKSY (Pradhan Mantri Kisan SAMPADA Yojana) schemes. Capital subsidies cover 35 percent to 50 percent of eligible cold-chain equipment and civil costs. ThermoVault provides full technical validation and certified DPR dossiers required for MoFPI subsidy filing and bankable project clearance."
    },
    {
      id: "bf-07",
      topic: "roi",
      q: "How does rapid shock-freezing preserve food weight and quality, generating direct financial returns for exporters?",
      a: "Rapid shock-freezing forms micro-fine ice crystals within food cells, preventing cellular membrane rupture. This eliminates drip loss during thawing, preserving exact product weight, texture, natural moisture, and flavor. For meat and seafood exporters, eliminating a typical 5 percent drip loss weight deficit yields hundreds of thousands of rupees in retained product value, providing full equipment payback within 12 to 18 months."
    },
    {
      id: "bf-08",
      topic: "maintenance",
      q: "How do preventive checks on evaporator fin pitch, door heaters, and expansion valves prevent ice formation build-up?",
      a: "Preventive servicing covers testing perimeter door frame heater cables monthly to prevent door freezing, inspecting electronic expansion valve superheat settings, and verifying evaporator fin spacing (wide 8mm–10mm fin pitch prevents rapid frost choking). Quarterly checks include compressor oil acidity tests, shaft seal inspections on two-stage compressors, and thermal imaging of panel joints to ensure maximum freezing efficiency and prevent unexpected thermal breakdown during heavy processing shifts."
    },
    {
      id: "bf-09",
      topic: "warranty",
      q: "What warranty duration and structural lifespan apply to heavy-duty blast freezer enclosures and two-stage compressors?",
      a: "ThermoVault supplies a comprehensive 24-month OEM warranty on blast freezer compressors, fan motors, and electronic expansion valves, alongside a 10-year structural guarantee on 150mm PUF wall panels. Engineered for extreme thermal cycling (-40°C to ambient), ThermoVault blast freezer enclosures provide an operational lifespan exceeding 18 to 22 years under recommended maintenance guidelines and proper floor heating operation to eliminate sub-zero structural degradation over decades."
    },
    {
      id: "bf-10",
      topic: "safety",
      q: "What safety alarms and emergency exit releases prevent operator entrapment, and how quickly is service delivered?",
      a: "ThermoVault blast freezers feature luminescent internal safety release handles that open mechanically from inside even if locked externally, internal emergency stop buttons, heated pressure relief valves to prevent vacuum panel collapse, and optical person-trapped alarms linked to central security panels. ThermoVault provides a 4-hour emergency on-site service response SLA across all regional food processing zones for continuous operational protection of cold room technicians and valuable frozen food stock."
    }
  ],

  "clean-room": [
    {
      id: "cr-01",
      topic: "installation",
      q: "What validation protocols and clean installation procedures govern the construction of ISO Class 5 to 8 clean rooms?",
      a: "Constructing cGMP-compliant clean rooms involves multi-stage installation protocols. ThermoVault erects flush-jointed modular wall and ceiling panels with coved corners, sealed airlocks, pass-boxes, and terminal HEPA filter modules. Following civil completion, our engineers execute DQ (Design Qualification), IQ (Installation Qualification), OQ (Operational Qualification), and PQ (Performance Qualification) testing, verifying air particle counts, room pressure differentials, and laminar airflow patterns within ten to twenty days."
    },
    {
      id: "cr-02",
      topic: "capacity",
      q: "How do air change rates (ACH) and room volume dictate the number of HEPA filter fan units required?",
      a: "Clean room air handling capacity is dictated by target ISO classification. An ISO Class 7 clean room requires 30 to 60 air changes per hour (ACH), whereas an ISO Class 5 area demands 240 to 480 ACH of laminar airflow. ThermoVault calculates total room volume and heat gain to determine exact CFM airflow, sizing terminal H14 HEPA filter fan units (99.995% efficiency at 0.3 microns) to maintain constant air cleanliness."
    },
    {
      id: "cr-03",
      topic: "electricity_consumption",
      q: "How much electricity do continuous HEPA air filtration and differential pressure control systems consume?",
      a: "Continuous 24/7 HEPA filtration and differential pressure fan operation represent a significant power draw. A 1,000 square foot ISO Class 7 clean room typically consumes 40 to 65 kW of electrical power. Utilizing ultra-low pressure drop H14 HEPA filters, variable-speed EC fan motors, and intelligent night-setback air controls reduces continuous electrical power consumption by up to 28 percent while preserving certified sterile particle boundaries."
    },
    {
      id: "cr-04",
      topic: "operating_cost",
      q: "What design practices, such as recirculating airflow loops, help pharmaceutical clean rooms minimize monthly utility costs?",
      a: "Implementing a 80/20 recirculating airflow system—where 80 percent of conditioned clean air is filtered, re-chilled, and recirculated while 20 percent fresh air is introduced—drastically reduces thermal conditioning loads compared to 100 percent fresh air systems. Paired with dehumidification wheel heat recovery, this approach slashes monthly HVAC operating costs for pharmaceutical clean facilities significantly without compromising sterile particle parameters or humidity boundaries required by stringent health authorities."
    },
    {
      id: "cr-05",
      topic: "customisation",
      q: "Can clean room wall panels, view panels, and airlocks be customized for hazardous drug compound handling?",
      a: "Yes, ThermoVault custom-builds negative-pressure containment clean rooms for hazardous drug formulation and potent compound handling. Customisation options include chemical-resistant HPL (High-Pressure Laminate) or SS304 flush wall panels, double-glazed flush view windows, interlocked electromagnetic door airlocks, misting decontamination showers, and dynamic pass-boxes designed for safe material transfer between dirty and clean production zones to prevent cross-contamination during active pharmaceutical manufacturing and clinical formulation processing."
    },
    {
      id: "cr-06",
      topic: "subsidies",
      q: "Are pharmaceutical clean rooms eligible for Production Linked Incentive (PLI) grants or state industrial technology subsidies?",
      a: "Yes, pharmaceutical, medical device, and semiconductor clean room construction projects qualify for capital subsidies under central PLI schemes and state industrial technology promotion policies. Eligible manufacturers can receive 10 to 25 percent capital interest subventions or direct technology upgrade grants. ThermoVault delivers accredited validation dossiers required for government subsidy compliance and regulatory audit approvals required for state and central technology funding disbursement."
    },
    {
      id: "cr-07",
      topic: "roi",
      q: "How does maintaining strict ISO air purity prevent batch contamination and deliver direct financial ROI for pharma producers?",
      a: "A single contaminated pharmaceutical batch can result in millions of rupees in lost raw materials, regulatory audit failure, and production downtime. Maintaining certified ISO air cleanliness, strict differential pressure (+15 Pa), and 45-55% relative humidity eliminates airborne bacterial contamination, ensuring 100 percent batch compliance and delivering full clean room investment payback within 12 to 18 months of active production, securing continuous quality compliance and high manufacturing yields."
    },
    {
      id: "cr-08",
      topic: "maintenance",
      q: "How often must HEPA filter integrity testing (DOP test) and differential pressure gauge recalibration be performed?",
      a: "cGMP regulatory standards mandate bi-annual HEPA filter integrity testing (PAO/DOP aerosol leak testing) and air velocity measurements. Differential pressure gauges, temperature/humidity sensors, and room particle counters require recalibration every six months. Pre-filter media should be replaced quarterly to protect terminal HEPA filters and maintain design static pressure across air handling units, preventing unexpected filter blinding, excessive static pressure drops, and airflow reduction."
    },
    {
      id: "cr-09",
      topic: "warranty",
      q: "What warranties cover cGMP-compliant cored panels, flush doors, and terminal HEPA filter housings?",
      a: "ThermoVault provides a 24-month warranty on AHU blowers, dehumidifiers, electromagnetic door locks, and control panels, alongside a 10-year warranty on aluminum honeycomb or PUF cored flush wall panels against warping and chemical degradation. Certified H14 HEPA filters carry manufacturer efficiency guarantees upon initial qualification handover and validation clearance, ensuring complete peace of mind, continuous compliance, and operational reliability for pharmaceutical facility directors."
    },
    {
      id: "cr-10",
      topic: "safety",
      q: "How do interlocking airlocks and positive pressure gradients ensure personnel safety and environmental containment?",
      a: "ThermoVault clean rooms utilize computerized interlock door controllers that allow only one airlock door to open at a time, preserving room pressure cascades. Maintaining positive differential pressure (+10 to +25 Pa) prevents outdoor airborne dust from entering sterile rooms, while negative pressure cascades in hazardous drug areas contain toxic compounds, protecting facility personnel and product integrity under strict WHO-GMP guidelines."
    }
  ],

  "hvac": [
    {
      id: "hvac-01",
      topic: "installation",
      q: "What site survey and ductwork installation steps are required for commercial building HVAC upgrades?",
      a: "Commercial HVAC installation begins with an engineering site survey analyzing structural ceiling height, roof chiller load limits, electrical capacity, and architectural floorplans. ThermoVault installs GI/PI insulated ductwork, chilled water piping networks, outdoor VRF or modular chiller units, and indoor fan coil units (FCU). System installation, pressure testing, balancing, and BMS commissioning are completed within two to six weeks dependent on square footage."
    },
    {
      id: "hvac-02",
      topic: "capacity",
      q: "How do HVAC engineers calculate total heat load tonnage and air volume (CFM) for commercial office spaces?",
      a: "HVAC engineers calculate cooling capacity using detailed heat load software. Math incorporates building envelope solar heat gain, glass window U-values, occupant density (approx. 100 sq ft per person), lighting loads (W/sq ft), IT server heat, and fresh air ventilation rates (ASHRAE 62.1 standards). A 10,000 square foot modern office building typically requires 30 TR to 45 TR of cooling capacity delivering 12,000 to 18,000 CFM of conditioned air."
    },
    {
      id: "hvac-03",
      topic: "electricity_consumption",
      q: "How do inverter VRF/VRV systems and magnetic bearing chillers lower seasonal electricity consumption?",
      a: "Inverter-driven Variable Refrigerant Flow (VRF) systems adjust compressor motor speed in precise micro-steps to match real-time indoor thermal loads, operating at partial load with exceptional IPLV energy ratings. Magnetic bearing oil-free centrifugal chillers eliminate mechanical friction, achieving full-load efficiency ratings below 0.55 kW/TR and reducing seasonal electricity consumption by 30 to 40 percent compared to fixed-speed chillers in commercial buildings."
    },
    {
      id: "hvac-04",
      topic: "operating_cost",
      q: "What automated building management system (BMS) controls provide the greatest operational cost savings?",
      a: "Integrating automated Building Management Systems (BMS) with BACnet or Modbus protocols delivers substantial operational cost savings. BMS features such as demand-controlled ventilation (DCV using indoor CO2 sensors), night setback schedules, automated chilled water supply temperature reset, and occupancy-sensor airflow modulation cut annual commercial HVAC utility expenses by 20 to 30 percent while maintaining optimum indoor thermal comfort and compliance with international workplace environmental standards."
    },
    {
      id: "hvac-05",
      topic: "customisation",
      q: "Can commercial HVAC systems be designed with multi-stage air purification and dedicated outdoor air systems (DOAS)?",
      a: "Yes, ThermoVault custom-designs commercial HVAC plants incorporating Dedicated Outdoor Air Systems (DOAS) with energy recovery ventilators (ERV). Systems can be customized with multi-stage air filtration—including G4 pre-filters, F9 fine filters, UV-C germicidal lamps, and electrostatic precipitators—to eliminate VOCs, PM2.5 particles, and airborne pathogens, ensuring superior indoor air quality (IAQ) across corporate office spaces, educational institutions, healthcare centers, and large-scale commercial retail complexes."
    },
    {
      id: "hvac-06",
      topic: "subsidies",
      q: "What tax incentives or energy-efficiency rebates are available for commercial facilities upgrading to 5-Star rated HVAC equipment?",
      a: "Commercial building owners upgrading to BEE 5-Star rated or high-SEER inverter HVAC equipment qualify for accelerated depreciation benefits (up to 40%) under income tax rules for energy-saving assets. Additionally, green building rating systems (IGBC, GRIHA, LEED) provide municipal property tax rebates and lower interest rates on commercial green building refinancing loans, improving long-term commercial asset value and attracting tier-one corporate tenants."
    },
    {
      id: "hvac-07",
      topic: "roi",
      q: "What payback period can commercial building owners expect when replacing legacy HVAC units with high-COP VRF systems?",
      a: "Replacing obsolete, inefficient package AC units with modern high-COP inverter VRF systems delivers full capital investment payback within 24 to 36 months. Operational savings stem directly from a 35 percent reduction in monthly electric bills, lower annual maintenance costs, and improved employee workplace productivity resulting from enhanced indoor thermal comfort and consistent humidity control across all office floor zones throughout peak summer and monsoon seasons."
    },
    {
      id: "hvac-08",
      topic: "maintenance",
      q: "What seasonal HVAC maintenance protocols prevent indoor air quality issues and refrigerant pressure drops?",
      a: "Seasonal HVAC maintenance includes bi-monthly washing of air filters, cleaning condensate drain pans with biocide tablets to prevent mold growth, checking indoor fan belt tension, and inspecting refrigerant operating pressures. Annual servicing involves chemical washing of outdoor condenser coils, testing electrical contactors, calibrating wall thermostats, and performing duct leak inspections to maintain peak system COP and prevent premature compressor electrical component degradation."
    },
    {
      id: "hvac-09",
      topic: "warranty",
      q: "What standard warranty terms cover commercial compressors, fan coil units, and structural ducting?",
      a: "ThermoVault provides a 5-year warranty on commercial VRF inverter compressors, alongside a 24-month comprehensive OEM warranty on indoor fan coil units, water pumps, and electronic control boards. Insulated factory-fabricated GI/PI ductwork carries a 10-year structural warranty against corrosion and joint air leakage under standard operating conditions in commercial building installations, backed by factory-trained regional engineering teams and dedicated customer support desks."
    },
    {
      id: "hvac-10",
      topic: "support",
      q: "What rapid-response SLA does ThermoVault maintain for commercial corporate clients across major metro centers?",
      a: "ThermoVault maintains dedicated corporate HVAC service teams across major commercial centers, including Pune, Mumbai, Thane, and Navi Mumbai. We guarantee a 4-hour on-site response SLA for critical corporate cooling failures. Our service agreements include quarterly preventive maintenance audits, emergency weekend dispatch, and 24/7 technical helpdesk support for commercial facility managers seeking zero operational downtime and uncompromised thermal comfort in corporate office environments."
    }
  ],

  "amc-maintenance": [
    {
      id: "amc-01",
      topic: "installation",
      q: "What initial site audit and diagnostic testing occur when onboarding an existing cold plant into an AMC contract?",
      a: "Onboarding an existing cold storage or refrigeration plant into a ThermoVault AMC begins with a comprehensive engineering site audit. Our technicians execute thermal imaging scan on PUF wall panel joints, perform oil acidity and moisture analysis on compressors, measure motor electrical current draw under load, test refrigerant operating pressures, and evaluate vibration metrics on fan motors. Baseline diagnostic reports and recommended corrective tune-ups are compiled before formal contract activation."
    },
    {
      id: "amc-02",
      topic: "maintenance",
      q: "What specific preventive maintenance services are included in ThermoVault quarterly AMC visits?",
      a: "ThermoVault quarterly AMC visits cover a rigorous 42-point checklist: chemical coil cleaning of air-cooled condensers, evaporator drain pan flushdowns, belt tensioning, compressor oil top-ups, filter-dryer replacements, expansion valve superheat adjustments, electrical terminal re-torquing, door gasket seal integrity checks, and digital telemetry sensor recalibration to maintain peak plant performance throughout the operating year, ensuring maximum energy efficiency and zero unplanned cooling downtime."
    },
    {
      id: "amc-03",
      topic: "electricity_consumption",
      q: "How does regular AMC maintenance improve system Coefficient of Performance (COP) and lower power bills?",
      a: "Fouled condenser coils and dirty evaporator fins force cooling compressors to operate at elevated head pressures, increasing electrical power draw by up to 20 percent. Routine AMC cleaning, refrigerant charge optimization, and valve adjustments restore original heat transfer efficiency, raising plant COP and reducing monthly electricity consumption by 15 to 22 percent across commercial and industrial cold storage installations operating under demanding ambient conditions."
    },
    {
      id: "amc-04",
      topic: "operating_cost",
      q: "How does proactive preventive maintenance cut annual emergency repair costs and extend plant operating life?",
      a: "Proactive preventive maintenance identifies minor mechanical wear—such as acidifying oil, loose electrical wiring, or worn fan bearings—before catastrophic failure occurs. Replacing a minor filter-dryer or contactor during scheduled servicing costs a fraction of an emergency compressor rebuild, reducing annual unexpected repair expenditure by up to 60 percent while doubling overall machinery operating lifespan, lowering power bills, and maintaining original thermal performance specifications."
    },
    {
      id: "amc-05",
      topic: "customisation",
      q: "Can AMC plans be customized with 24/7 IoT telemetry remote monitoring and dedicated resident technician coverage?",
      a: "Yes, ThermoVault provides highly customizable AMC packages ranging from basic preventive contracts to comprehensive 24/7 operational SLAs. Clients can opt for continuous IoT telemetry monitoring with automated SMS/email alert triggers, dedicated full-time resident technicians stationed on-site for large industrial plants, and tailored spare part stocking inventory held at the facility for instant replacement during planned quarterly servicing visits or emergency breakdown calls."
    },
    {
      id: "amc-06",
      topic: "subsidies",
      q: "Can AMC operational contracts be budgeted under government maintenance assistance grants?",
      a: "While capital subsidies primarily target new cold infrastructure, certain operational assistance grants under state food processing policies and cold chain revival schemes allow AMC preventive maintenance expenses to be claimed under annual operational support funds. ThermoVault delivers detailed maintenance logs and GST-compliant service invoices required for grant reimbursement audit filings and regulatory compliance during annual government subsidy and tax audit inspections."
    },
    {
      id: "amc-07",
      topic: "roi",
      q: "How does an Annual Maintenance Contract generate positive financial ROI by eliminating unexpected facility downtime?",
      a: "Unplanned cold room downtime can result in total destruction of stored perishable goods worth millions. Investing in a structured ThermoVault AMC costs less than 3 to 5 percent of annual plant value, while preventing catastrophic inventory loss and maintaining peak electrical efficiency. The resulting power savings and risk elimination deliver a positive ROI within the first six months of coverage."
    },
    {
      id: "amc-08",
      topic: "support",
      q: "What is the guaranteed response time SLA for critical refrigeration breakdown calls in industrial zones?",
      a: "ThermoVault AMC contracts guarantee an on-site service engineer response within 4 hours for emergency breakdown calls across major industrial belts including Pune MIDC, Chakan, Talegaon, Ranjangaon, Nashik, and Thane. Emergency breakdown hotlines operate 24 hours a day, 365 days a year, backed by stocked mobile service vans and rapid spare parts dispatch to restore plant cooling rapidly without inventory deterioration."
    },
    {
      id: "amc-09",
      topic: "warranty",
      q: "Are spare parts, refrigerant top-ups, and compressor overhauls included in Comprehensive AMC packages?",
      a: "Under ThermoVault Comprehensive AMC packages, all major mechanical replacement parts—including compressor contactors, fan motors, expansion valves, solenoid coils, pressure switches, and routine refrigerant top-ups—are covered at zero additional cost. Non-comprehensive AMC options cover labor and preventive visits, with spare parts supplied at pre-agreed contracted discount rates for clear financial budgeting, predictable maintenance expenditure, and transparent operational cost management across multi-site facilities."
    },
    {
      id: "amc-10",
      topic: "safety",
      q: "How do AMC safety audits ensure compliance with pressure vessel regulations and gas leak safety standards?",
      a: "During every AMC visit, ThermoVault engineers execute safety compliance audits: testing high-pressure safety cut-out switches, checking relief valve seal tags, inspecting ammonia/Freon gas leak detectors, testing emergency door release handles, and verifying electrical grounding continuity to ensure total compliance with industrial safety and pressure vessel standards across active plant sites, eliminating legal non-compliance risks, preventing gas leaks, and safeguarding operating site personnel."
    }
  ],

  "refrigeration-consultancy": [
    {
      id: "rc-01",
      topic: "installation",
      q: "What specific thermal engineering and sizing services are included in a ThermoVault refrigeration consultation?",
      a: "A ThermoVault refrigeration engineering consultation delivers a end-to-end design package. Services include site thermal load math, structural civil layout drafting, CAD piping schematics, electrical single-line diagrams (SLD), equipment BOM selection, vendor specification analysis, and step-by-step contractor installation guidelines. Our independent engineering review prevents costly design errors before civil site ground-breaking and equipment procurement, ensuring perfect thermal match and smooth project execution."
    },
    {
      id: "rc-02",
      topic: "capacity",
      q: "How do consultation engineers perform computerized heat load modeling to prevent under- or over-sizing of equipment?",
      a: "Consulting engineers execute 3D thermal load modeling using computerized thermodynamic software. Math accounts for peak summer ambient dry/wet bulb temperatures, product specific heat, daily mass loading rates, door opening frequencies, lighting heat, and insulation U-factors. Accurately matching compressor TR tonnage to actual thermal load profile eliminates undersized cooling failures and avoids capital waste from over-sized machinery that leads to short-cycling and inefficient power consumption."
    },
    {
      id: "rc-03",
      topic: "electricity_consumption",
      q: "How does pre-construction refrigeration consulting help clients design systems with minimum daily kWh requirements?",
      a: "Pre-construction consulting evaluates lifecycle energy performance during the drafting stage. By recommending optimized insulation thickness, sub-cooling heat exchangers, floating condensing controls, variable-frequency drives, and high-COP compressor selections, our consulting engineers design cold chain facilities that consume 20 to 35 percent less daily electricity than standard off-the-shelf installations, generating massive lifetime utility savings and superior cooling performance for commercial cold store developers."
    },
    {
      id: "rc-04",
      topic: "operating_cost",
      q: "How do detailed engineering audits identify hidden operational inefficiencies in existing cold storage plants?",
      a: "Detailed energy audits utilize thermal imaging cameras, ultrasonic refrigerant leak detectors, ultrasonic flowmeters, and power quality analyzers. Our consulting engineers identify thermal insulation leaks, scale accumulation in condensers, compressor valve blow-by, and power factor drops, delivering an actionable audit report with corrective steps to cut annual operating expenditure significantly while restoring original design cooling capacity and thermal transfer rates across existing facilities."
    },
    {
      id: "rc-05",
      topic: "customisation",
      q: "Can consultancy services be tailored for specialized applications like cryogenic cooling or thermal energy storage?",
      a: "Yes, ThermoVault consulting engineers possess specialized expertise in custom thermodynamic applications. We deliver custom engineering consultancy for sub-zero cryogenic freezing (-80°C), phase-change material (PCM) cold storage, ice thermal energy storage (ITES), CO2/Ammonia cascade refrigeration systems, and sterile clean room HVAC integration tailored to specific industrial process needs and space limitations, delivering rigorous thermodynamic validation, custom control logic, and reliable operation for complex engineering projects."
    },
    {
      id: "rc-06",
      topic: "subsidies",
      q: "How does ThermoVault prepare bankable Detailed Project Reports (DPR) to secure maximum government subsidies?",
      a: "ThermoVault drafts bankable Detailed Project Reports (DPR) formatted to meet strict National Horticulture Board (NHB), MIDH, MoFPI, and NABARD funding guidelines. Our consultancy dossiers include certified engineering drawings, thermal load calculations, itemized cost estimates, financial viability metrics (IRR, NPV, DSCR), and subsidy eligibility compliance certificates necessary for rapid bank loan and grant approvals from national financial institutions and horticulture departments."
    },
    {
      id: "rc-07",
      topic: "roi",
      q: "What financial forecasting and payback analysis are provided in a pre-investment feasibility consultation report?",
      a: "Pre-investment feasibility reports provide comprehensive financial modeling. Deliverables include total capital expenditure (CapEx) projections, operational expenditure (OpEx) energy estimates, expected produce loss reduction figures, cash flow forecasts, Internal Rate of Return (IRR), and Net Present Value (NPV) math, demonstrating exact return on investment timelines (typically 2 to 3 years) for institutional investors, agribusiness entrepreneurs, cooperative leaders, and commercial bank credit underwriters during project evaluation."
    },
    {
      id: "rc-08",
      topic: "maintenance",
      q: "What diagnostic tools and thermal imaging sensors do consulting engineers use during on-site energy audits?",
      a: "On-site energy audits utilize calibrated industrial diagnostic instruments: FLIR thermal imaging cameras to locate insulation thermal bridging, ultrasonic leak detectors to locate refrigerant and air leaks, digital anemometers for duct velocity balancing, power quality analyzers for electrical harmonics, and pressure/temperature data loggers for continuous thermodynamic profiling under active plant load, delivering empirical performance data to guide targeted system performance optimization and energy reduction."
    },
    {
      id: "rc-09",
      topic: "warranty",
      q: "What technical deliverables, CAD schematics, and equipment lifespan projections do clients receive?",
      a: "Clients receive a complete engineering design package: stamped 2D/3D CAD layout drawings, detailed equipment specification sheets, vendor comparison matrices, thermal load calculation reports, commissioning checklist protocols, and 20-year equipment lifecycle maintenance projections, guaranteeing total engineering clarity, regulatory compliance, risk mitigation, full warranty validation, and complete asset ownership throughout pre-construction planning, site construction, initial plant commissioning, hand-over validation, and long-term commercial facility operation."
    },
    {
      id: "rc-10",
      topic: "support",
      q: "Where are ThermoVault consulting engineers located, and can they provide turnkey project management oversight?",
      a: "ThermoVault consulting engineers are stationed at our central engineering headquarters in Pune, providing consulting services across India and international markets. In addition to standalone design consultancy, we offer complete Turnkey Project Management Oversight—monitoring contractor construction quality, verifying equipment FAT/SAT testing, and managing site commissioning for complex industrial installations, guaranteeing on-time project completion, seamless commissioning, and strict adherence to pre-approved capital budgets."
    }
  ],

  "custom-engineering": [
    {
      id: "ce-01",
      topic: "installation",
      q: "What bespoke design and fabrication workflow is followed for non-standard industrial cooling projects?",
      a: "Custom engineering projects follow a rigorous five-stage engineering workflow: 1) Initial process thermal analysis and site constraint survey, 2) 3D CAD modeling and finite element simulation, 3) Precision factory fabrication of skid-mounted chillers and custom vessel assemblies, 4) Factory Acceptance Testing (FAT), and 5) On-site rigging, piping, and automated commissioning within pre-agreed project timelines under strict quality management protocols matching ISO 9001 and industrial engineering standards."
    },
    {
      id: "ce-02",
      topic: "capacity",
      q: "How do custom engineering teams design refrigeration systems for extreme ambient conditions or unconventional footprints?",
      a: "Our custom engineering team designs heavy-duty cooling packages capable of continuous operation in extreme ambient temperatures up to +52°C. For tight or irregular industrial footprints, we fabricate vertical skid-mounted compressor packages, split-level condensing modules, or custom containerized mobile cold rooms engineered with precise refrigeration tonnage (TR) tailored to client space constraints and thermal requirements, enabling seamless deployment in space-constrained urban or industrial facilities."
    },
    {
      id: "ce-03",
      topic: "electricity_consumption",
      q: "How are custom-engineered cooling plants optimized for low energy consumption using heat recovery exchangers?",
      a: "Custom-engineered systems maximize energy efficiency by integrating waste heat recovery exchangers. Condenser heat rejected during refrigeration is captured to heat process water up to +60°C for sanitation or boiler pre-heating at zero additional power cost. Paired with custom VFD compressor control loops, overall facility energy consumption drops by 25 to 35 percent during daily production cycles, transforming rejected waste heat into valuable secondary thermal utility."
    },
    {
      id: "ce-04",
      topic: "operating_cost",
      q: "What lifecycle cost modeling is conducted during the custom design phase to control long-term operational expenditures?",
      a: "During the custom design phase, ThermoVault conducts 20-year Lifecycle Cost Analysis (LCCA). We evaluate initial equipment CapEx against projected OpEx (electricity, water, maintenance, refrigerant replenishment). By optimizing component efficiencies and selecting low-maintenance materials upfront, we minimize cumulative 20-year operational expenditures substantially for continuous manufacturing facilities requiring maximum equipment reliability, low electrical power bills, predictable lifecycle expenses, zero unexpected downtime, and minimum operational friction."
    },
    {
      id: "ce-05",
      topic: "customisation",
      q: "What specialized material options, such as SS316, explosion-proof motors, or titanium heat exchangers, are offered?",
      a: "ThermoVault offers comprehensive material customisation: marine-grade SS316L or titanium shell-and-tube heat exchangers for corrosive fluids, ATEX-certified flameproof electric motors for chemical plants, anti-corrosive Blygold coil coatings for coastal environments, and custom industrial PLC panels equipped with customized Modbus/Profibus communications protocols for integrated factory automation, real-time data logging, remote telemetry monitoring, cloud dashboards, and seamless centralized supervisory control (SCADA) network compatibility."
    },
    {
      id: "ce-06",
      topic: "subsidies",
      q: "Can custom-engineered cold chain equipment qualify for government innovation grants and technology subsidies?",
      a: "Yes, bespoke engineered refrigeration systems incorporating green technology, natural refrigerants, or solar-hybrid integration qualify for R&D innovation grants, SIDBI green technology soft loans, and MoFPI technology modernization capital subsidies (up to 50% eligible funding). ThermoVault assists clients with technical dossier submission for innovation grant approval and banking verification to ensure full capital subsidy recovery and successful financial grant disbursement for innovative engineering installations."
    },
    {
      id: "ce-07",
      topic: "roi",
      q: "How does bespoke engineering deliver superior long-term ROI compared to off-the-shelf standard refrigeration packages?",
      a: "Off-the-shelf standard chillers often result in operational compromises, excessive energy consumption, and frequent breakdowns when applied to unique process conditions. Custom-engineered machinery is precisely matched to exact thermodynamic process loads, delivering higher operating efficiency, zero process downtime, and longer machinery lifespan, yielding superior overall financial ROI over a 15 to 20 year timeline, eliminating costly retrofits and unexpected equipment replacement."
    },
    {
      id: "ce-08",
      topic: "maintenance",
      q: "What factory acceptance testing (FAT) and customized maintenance protocols apply to bespoke machinery?",
      a: "Every custom-engineered chiller skid undergoes rigorous Factory Acceptance Testing (FAT) at our manufacturing plant prior to dispatch: hydrostatic pressure testing, electrical load running tests, safety relief testing, and vibration analysis. Following installation, we supply customized O&M manuals, preventive maintenance schedules, and dedicated spare part kits tailored to the bespoke machinery for seamless site servicing and minimal downtime during routine maintenance interventions."
    },
    {
      id: "ce-09",
      topic: "warranty",
      q: "What comprehensive warranty protection covers custom-designed compressors, pressure vessels, and control panels?",
      a: "ThermoVault provides a comprehensive 24-month OEM warranty on custom compressor skids, pressure vessels, heat exchangers, and PLC control panels, with extended 5-year warranty options available. Custom-fabricated structural steel frames and SS316 vessel assemblies carry a 10-year structural warranty against manufacturing defects, weld degradation, and thermal stress cracking under continuous industrial duty in harsh operating environments and high ambient temperature conditions."
    },
    {
      id: "ce-10",
      topic: "safety",
      q: "What custom safety interlocks, fail-safe redundancy systems, and lifetime technical support are provided?",
      a: "Bespoke engineering solutions integrate triple-redundant safety interlocks: dual-circuit compressor backup, automated N+1 pump redundancy, pressure relief valve manifolds, emergency power transfer switches, and secondary containment loops. ThermoVault provides lifetime technical support and priority on-site service response for all custom-engineered installations to guarantee maximum operational safety, continuous plant uptime, reduced energy costs, extended machinery lifespan, and comprehensive asset protection across complex processing plants."
    }
  ]
};

/**
 * Service Slug Normaliser & FAQ Lookup
 * Maps any service slug or route path to the correct 10 structured FAQs.
 */
export function getFaqsForService(slugOrPath: string): FaqItem[] {
  if (!slugOrPath) return SERVICE_FAQS["cold-storage"];

  const cleaned = slugOrPath
    .toLowerCase()
    .trim()
    .replace(/^\/services\//, "")
    .replace(/^\//, "");

  // Alias Mappings for canonical service routes
  const slugMap: Record<string, string> = {
    "mushroom-saffron-cultivation": "mushroom-saffron-cultivation",
    "mushroom-saffron": "mushroom-saffron-cultivation",
    "saffron-mushroom": "mushroom-saffron-cultivation",

    "cold-storage": "cold-storage",
    "modular-cold-rooms": "cold-storage",
    "cold-room": "cold-storage",
    "cold-rooms": "cold-storage",

    "ripening-chambers": "ripening-chambers",
    "ripening-chamber": "ripening-chambers",
    "fruits-vegetables": "ripening-chambers",

    "dairy-refrigeration": "dairy-refrigeration",
    "dairy-milk-products": "dairy-refrigeration",
    "dairy": "dairy-refrigeration",

    "industrial-refrigeration": "industrial-refrigeration",
    "refrigeration-systems": "industrial-refrigeration",
    "industrial-cooling": "industrial-refrigeration",

    "warehouse-cooling": "warehouse-cooling",
    "warehouse-cooling-systems": "warehouse-cooling",
    "last-mile-dark-store": "warehouse-cooling",

    "blast-freezer": "blast-freezer",
    "blast-freezers": "blast-freezer",
    "blast-chillers": "blast-freezer",
    "blast-chiller": "blast-freezer",
    "meat-poultry": "blast-freezer",
    "seafood-fish": "blast-freezer",

    "clean-room": "clean-room",
    "clean-rooms": "clean-room",
    "pharmaceuticals": "clean-room",

    hvac: "hvac",
    "hvac-systems": "hvac",
    "commercial-hvac": "hvac",

    "amc-maintenance": "amc-maintenance",
    amc: "amc-maintenance",
    maintenance: "amc-maintenance",

    "refrigeration-consultancy": "refrigeration-consultancy",
    consultation: "refrigeration-consultancy",
    consultancy: "refrigeration-consultancy",
    "subsidy-assistant": "refrigeration-consultancy",

    "custom-engineering": "custom-engineering",
    "custom-engineering-solutions": "custom-engineering",
  };

  const matchedSlug = slugMap[cleaned] || cleaned;

  return SERVICE_FAQS[matchedSlug] || SERVICE_FAQS["cold-storage"];
}

/**
 * Generate Google FAQ Schema.org JSON-LD object for SEO Rich Results
 */
export function generateFaqSchema(faqs: FaqItem[]): FaqSchemaLD {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
