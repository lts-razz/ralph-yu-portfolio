export interface FreelanceGraphic {
  title: string;
  summary: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export const freelanceIntro =
  "Di Ba I.T Ka is my freelance computer services business: repairs, upgrades and technical support for computers, laptops and digital cameras.";

export const freelanceIdentity = {
  name: "Di Ba I.T Ka",
  descriptor: "Computer and Digicam Services",
  summary:
    "A one-person repair, upgrade and support business. Customers reach it through its Facebook Page, by phone and email, and the same details appear on its poster.",
  facebookUrl: "https://www.facebook.com/DiBaITKa",
  facebookLabel: "facebook.com/DiBaITKa",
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

export const freelanceGraphics: FreelanceGraphic[] = [
  {
    title: "Services poster",
    summary:
      "A student-budget poster headed \u201cBudget Studyante\u201d. It lists the services offered, the items repaired and custom PC builds, with the business\u2019s contact details.",
  },
  {
    title: "Business placard",
    summary: "The placard graphic used as the image on Di Ba I.T Ka\u2019s social posts.",
  },
];
