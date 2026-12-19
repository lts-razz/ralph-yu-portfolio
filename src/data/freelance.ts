import { shotsIn, type Shot } from "./shots";

const shot = shotsIn("/screenshots/business");

export const freelanceIntro =
  "Di Ba I.T Ka is my freelance computer services business: repairs, upgrades and technical support for computers, laptops and digital cameras.";

export const freelanceIdentity = {
  name: "Di Ba I.T Ka",
  descriptor: "Computer and Digicam Services",
  summary:
    "A one-person repair, upgrade and support business. Customers reach it through its Facebook Page, by phone and email, and the same details appear on its posters.",
  facebookUrl: "https://www.facebook.com/DiBaITKa",
  facebookLabel: "facebook.com/DiBaITKa",
  logo: shot(
    "brand-logo.jpg",
    "Di Ba I.T Ka logo",
    "Di Ba I.T. Ka? Tech Repair and Services logo: a pixel-art portrait of a curly-haired person in glasses on a blue circuit-board background.",
  ),
};

export const freelanceServices = [
  {
    title: "Support",
    items: "Optimization \u00b7 Reformatting \u00b7 Troubleshooting \u00b7 Tech consults",
  },
  {
    title: "Repairs",
    items: "Laptops \u00b7 PCs \u00b7 Chargers \u00b7 Mice \u00b7 Keyboards \u00b7 Monitors \u00b7 Phone LCDs \u00b7 Laptop screen replacement",
  },
  {
    title: "Upgrades and builds",
    items: "SSD upgrades \u00b7 PC and laptop tune-ups \u00b7 Custom PC builds",
  },
  {
    title: "Digicam",
    items: "Camera sensor cleaning for digital and mirrorless cameras",
  },
];

export const serviceMasterlists: Shot[] = [
  shot(
    "service-masterlist-hardware.jpg",
    "Service masterlist: hardware",
    "Service masterlist for hardware services, listing surface clean, deep clean, full clean and part installation with a description of each.",
    true,
  ),
  shot(
    "service-masterlist-software.jpg",
    "Service masterlist: software",
    "Service masterlist for software services, listing app installation, optimizations, reformat or factory reset and OS installation with a description of each.",
    true,
  ),
];

export const freelanceBanner = shot(
  "business-placard-banner.jpg",
  "Business placard banner",
  "Di Ba I.T. Ka banner listing student-focused services, with a technician working inside an open desktop computer beside a laptop, monitor and tower PC.",
  true,
);

export const freelanceGraphics: Shot[] = [
  shot(
    "poster-budget-studyante.jpg",
    "Services poster: Budget Studyante",
    "Poster headed Budget Studyante listing what Di Ba I.T. Ka does and repairs, with a white gaming PC and the business contact details.",
    true,
  ),
  shot(
    "poster-services-offered.jpg",
    "Services poster: student-focused services",
    "Services Offered poster with student-focused services at student-friendly prices, listing what the business does and repairs.",
    true,
  ),
  shot(
    "poster-free-consultations.jpg",
    "Poster: free consultations",
    "Free Consultations poster listing the services offered, with a QR code linking to the Facebook Page.",
    true,
  ),
  shot(
    "pc-build-infographic.jpg",
    "PC build infographic",
    "Your PC Build Here infographic showing a white PC case with callouts for the CPU, cooling, motherboard, RAM and power supply.",
    true,
  ),
  shot(
    "facebook-post-now-serving-dingalan-baliwag.jpg",
    "Facebook post: service areas",
    "Facebook post announcing the business is now serving Dingalan and Baliwag, with home service available.",
    true,
  ),
];
