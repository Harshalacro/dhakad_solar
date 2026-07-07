export const stats = [
  { value: "12+", label: "MW Installed Capacity" },
  { value: "1,800+", label: "Homes & Businesses Powered" },
  { value: "9", label: "States Served" },
  { value: "25 Yr", label: "Performance Warranty" },
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  bullets: string[];
  idealFor: string;
};

export const services: Service[] = [
  {
    slug: "residential-rooftop",
    title: "Residential Rooftop Solar",
    summary:
      "Turnkey rooftop solar for independent houses, villas and apartments — sized to your sanctioned load and roof area.",
    bullets: [
      "Free shadow & structural site survey",
      "Tier-1 panels with 25-year output warranty",
      "PM Surya Ghar subsidy paperwork handled end-to-end",
      "Net-metering liaison with your DISCOM",
    ],
    idealFor: "Homeowners looking to cut monthly electricity bills",
  },
  {
    slug: "commercial-industrial",
    title: "Commercial & Industrial Solar",
    summary:
      "High-capacity rooftop and ground-mount systems engineered for factories, warehouses, offices and institutions.",
    bullets: [
      "Load analysis & ROI / payback modelling",
      "Open-access and group-captive advisory for large loads",
      "String and central inverter architecture options",
      "SCADA-based remote performance monitoring",
    ],
    idealFor: "Businesses with high daytime power consumption",
  },
  {
    slug: "solar-carports",
    title: "Solar Carports & Ground-Mount",
    summary:
      "Elevated carport structures and ground-mounted arrays for campuses, factories and farmland with spare open area.",
    bullets: [
      "Galvanised steel mounting structures",
      "Dual-use design — shaded parking plus power generation",
      "Wind and load compliant civil engineering",
      "Suited for large open plots and parking lots",
    ],
    idealFor: "Campuses and plants with open land or parking area",
  },
  {
    slug: "net-metering-subsidy",
    title: "Net Metering & Subsidy Assistance",
    summary:
      "We manage the paperwork maze — DISCOM applications, inspections and subsidy disbursal — so you don't have to.",
    bullets: [
      "PM Surya Ghar: Muft Bijli Yojana application filing",
      "Net-metering agreement & bi-directional meter coordination",
      "State-specific subsidy and accelerated depreciation guidance",
      "Regular status updates until commissioning",
    ],
    idealFor: "Anyone who wants a hassle-free approvals process",
  },
  {
    slug: "operations-maintenance",
    title: "Operation & Maintenance (O&M / AMC)",
    summary:
      "Scheduled cleaning, inspection and performance audits to keep your plant generating at peak efficiency for decades.",
    bullets: [
      "Periodic panel cleaning & thermal imaging checks",
      "Inverter and wiring health inspections",
      "Generation monitoring with monthly performance reports",
      "Priority breakdown support under AMC plans",
    ],
    idealFor: "Existing solar owners who want guaranteed uptime",
  },
  {
    slug: "epc-consulting",
    title: "Solar EPC & Consulting",
    summary:
      "Full engineering, procurement and construction for developers and enterprises planning large-scale solar projects.",
    bullets: [
      "Detailed engineering design & single-line diagrams",
      "Vendor-neutral equipment procurement",
      "End-to-end project management and commissioning",
      "Feasibility studies and financial structuring support",
    ],
    idealFor: "Developers and enterprises planning MW-scale projects",
  },
];

export type Project = {
  name: string;
  location: string;
  capacity: string;
  category: "Residential" | "Commercial" | "Industrial";
  description: string;
};

export const projects: Project[] = [
  {
    name: "Sunrise Residency Rooftop",
    location: "Vijay Nagar, Indore",
    capacity: "8 kW",
    category: "Residential",
    description: "On-grid rooftop system for a 4BHK villa, cutting the monthly bill to near-zero.",
  },
  {
    name: "Greenfield Apartments",
    location: "Rau, Indore",
    capacity: "45 kW",
    category: "Residential",
    description: "Shared rooftop array powering common-area loads for a 96-flat housing society.",
  },
  {
    name: "Precision Auto Components",
    location: "Pithampur, Madhya Pradesh",
    capacity: "220 kW",
    category: "Industrial",
    description: "Roof-mounted array offsetting daytime factory load and reducing demand charges.",
  },
  {
    name: "Horizon Business Park",
    location: "AB Road, Indore",
    capacity: "150 kW",
    category: "Commercial",
    description: "Multi-tenant office campus system with SCADA monitoring across three rooftops.",
  },
  {
    name: "AgroFresh Cold Storage",
    location: "Dewas, Madhya Pradesh",
    capacity: "310 kW",
    category: "Industrial",
    description: "Ground-mount and rooftop hybrid system supporting round-the-clock cold storage load.",
  },
  {
    name: "Lakeview Public School",
    location: "Ujjain, Madhya Pradesh",
    capacity: "60 kW",
    category: "Commercial",
    description: "Campus-wide installation cutting operating costs and doubling as a STEM learning exhibit.",
  },
];

export const testimonials = [
  {
    quote:
      "Dhakad Solar handled our subsidy application and net-metering paperwork completely — we didn't have to visit the DISCOM office even once.",
    author: "Homeowner, Vijay Nagar, Indore",
  },
  {
    quote:
      "Our factory's daytime power cost dropped by over 60% within the first billing cycle after commissioning.",
    author: "Plant Manager, Pithampur",
  },
  {
    quote:
      "Professional site survey, transparent quote, and the installation was completed in under a week. Truly a dhakad team.",
    author: "Housing Society Secretary, Rau, Indore",
  },
];

export const processSteps = [
  {
    title: "Site Assessment",
    description: "Free shadow analysis, roof survey and load study by our engineers.",
  },
  {
    title: "Custom Design",
    description: "System sizing, equipment selection and a transparent proposal.",
  },
  {
    title: "Approvals & Subsidy",
    description: "We file DISCOM and subsidy paperwork on your behalf.",
  },
  {
    title: "Installation",
    description: "Certified in-house crews complete mounting, wiring and safety checks.",
  },
  {
    title: "Commissioning & Monitoring",
    description: "Net-meter activation, handover, and ongoing performance tracking.",
  },
];
