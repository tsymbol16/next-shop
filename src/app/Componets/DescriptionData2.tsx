export type FeatureItem = {
    img: string;
    title: string;
    text: string;
    link?: {
        label: string;
        href: string;
    };
};

export type WarningData = {
  text: string;
  image: string;
};

export type DescriptionData = {
  title: string;
  summary: string;
  features: FeatureItem[];
  safety: string;
  guarantee: string;
  warning: WarningData;
  image: string;
};

const descriptionData: DescriptionData = {
  title: "Hello",
  summary: "Your high quality acrylic paints contain smooth, rich pigmented color to help you create paintings that you are proud of. From Titanium White to Ultramarine Blue and all the primary colors in between. Suitable for multi-surface artwork including: fabric, wood, canvas",
  image: "/img/paintSet.png",
  features: [
    {
        img: "/img/Tick.svg",
        title: "24 Thick, Heavy Body Premium Pigments:",
        text: "Your high quality acrylic paints contain smooth, "
    },
    {
        img: "/img/Tick.svg",
        title: "68% MORE PAINT",
        text: "with our 37ml (1.25 oz) tubes as compared with most paint sets in the art supplies categoryYour high quality acrylic paints contain smooth, rich pigmented color to help you create paintings that you are proud of. From Titanium White to Ultramarine Blue and all the primary colors in between. Suitable for multi-surface artwork including: fabric, wood, canvasYour high quality acrylic paints contain smooth, rich pigmented color to help you create paintings that you are proud of. From Titanium White to Ultramarine Blue and all the primary colors in between. Suitable for multi-surface artwork including: fabric, wood, canvasYour high quality acrylic paints contain smooth, rich pigmented color to help you create paintings that you are proud of. From Titanium White to Ultramarine Blue and all the primary colors in between. Suitable for multi-surface artwork including: fabric, wood, canvas"
    },
    {
        img: "/img/Tick.svg",
        title: "BONUS:",
        text: "FREE paint mixing ebook included! Learn how to mix your own paint colors created by master artist Feliks K, host of the popular @colorbyfeliks YouTube & Instagram communities with over 1 Million followers worldwide",
        link: {
            label: "@colorbyfeliks",
            href: "#"
        }
    }
  ],
  safety: "Certified safe & non-toxic. Each of our 24 colors is individually tested and certified non-toxic conforming to ASTM D-4236 standards",
  guarantee: "100% Satisfaction Guarantee. We want you to love and recommend your ColorByFeliks paints. That is why they are backed by our manufacturer 90-day money back guarantee. If you're not satisfied with your product, return it to us for a refund or product replacement.",
  warning: {
    text: "Additional Import fees/other Custom fees may apply and vary depending on which country you are from",
    image: "/img/Danger.svg"
  }
};

export default descriptionData;
