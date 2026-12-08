import { describe, expect, it } from "vitest";
import { caseStudies, designTitles, experiences, featuredCampaigns, karmolSite, siteCopy, supportingProjects } from "@/content/portfolio";
import { directionFor } from "@/lib/language";

describe("portfolio case studies", () => {
  it("groups the marketing research methodology with the laundry app plan", () => {
    const laundry = caseStudies.find((project) => project.id === "laundry");

    expect(laundry?.deliverables.map((item) => item.file)).toEqual([
      "/files/Laundry_App_Marketing_Plan.pptx",
      "/files/Laundry_App_Marketing_Plan.pdf",
      "/files/Marketing_Research_Methodology.pdf",
    ]);
    expect(supportingProjects.some((project) => project.id === "research")).toBe(false);
  });

  it("opens the design gallery with Boeing, Chanel, then Flowers", () => {
    expect(designTitles.slice(0, 3).map((title) => title.en)).toEqual([
      "Boeing — Vintage Poster (Photoshop)",
      "Chanel Coco Noir — Ad Design",
      "Flowers — Photography (Photoshop)",
    ]);
  });

  it("keeps Arabic content right-to-left and English content left-to-right", () => {
    expect(directionFor("ar")).toBe("rtl");
    expect(directionFor("en")).toBe("ltr");
  });

  it("preserves the verified Bank of Palestine result", () => {
    const bank = experiences.find((item) => item.company.en === "Bank of Palestine");
    expect(bank?.tags.some((tag) => tag.en === "35 Accounts / Day")).toBe(true);
  });

  it("records 50 qualified leads from the Rashfh Cafe field campaign", () => {
    const campaign = featuredCampaigns.find((item) => item.id === "bank-field-campaign");
    expect(campaign?.metric?.value).toBe(50);
  });

  it("uses the latest completed Karunya training dates", () => {
    const karunya = experiences.find((item) => item.company.en.includes("Karunya University"));
    expect(karunya?.period.en).toBe("August – September 2026 · Completed");
  });

  it("offers the Arabic Karmol plan without exposing a CV download", () => {
    const karmol = caseStudies.find((project) => project.id === "karmol");
    expect(karmol?.deliverables[0].file).toBe("/files/Karmol_Arabic_Marketing_Plan.pdf");

    const publicFiles = [
      ...caseStudies.flatMap((project) => project.deliverables.map((item) => item.file)),
      ...supportingProjects.flatMap((project) => project.file ? [project.file] : []),
    ];
    expect(publicFiles.some((file) => /cv/i.test(file))).toBe(false);
  });

  it("features the Karmol website as built by Hiba in both languages", () => {
    expect(karmolSite.url).toBe("https://hiba-karmol.ai.studio/");
    expect(karmolSite.logo).toBe("https://hiba-karmol.ai.studio/assets/karmoul-logo-full.png");
    expect(karmolSite.eyebrow.en).toContain("Hiba Saaidah");
    expect(karmolSite.eyebrow.ar).toContain("هبة السعايدة");
    expect(karmolSite.highlights).toHaveLength(4);
    expect(karmolSite.cta.en).toBe("Explore the live website");
    expect(karmolSite.cta.ar).toBe("استكشفي الموقع مباشرة");
  });

  it("credits the reels gallery as AI-designed for La Soiree in both languages", () => {    const { description, credit } = siteCopy.reels;

    expect(description.en).toContain("AI");
    expect(description.en).toContain("La Soiree");
    expect(description.ar).toContain("الذكاء الاصطناعي");
    expect(description.ar).toContain("La Soiree");
    expect(credit.en).toContain("La Soiree");
    expect(credit.ar).toContain("La Soiree");
  });
});
