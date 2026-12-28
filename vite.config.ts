import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";

const SITE_ORIGIN = "https://ascendindia.org.in";

interface OgRouteDef {
  outFile: string;
  routePath: string;
  title: string;
  description: string;
  keywords: string;
  imagePrefix?: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  ogType: "website" | "article";
  articleMeta?: {
    publishedTime: string;
    modifiedTime: string;
    author: string;
    section: string;
    tags: string[];
  };
}

const OG_ROUTES: OgRouteDef[] = [
  {
    outFile: "services.html",
    routePath: "/services",
    title: "Best De-Addiction & Rehabilitation Services in Kolkata | ASCEND",
    description:
      "Comprehensive recovery services at ASCEND Kolkata: premium in-house rehabilitation, alcohol & drug de-addiction, Nesha Mukti Kendra care, psychiatric OPD, and daycare in Kolkata.",
    keywords:
      "best de-addiction centre in kolkata, nesha mukti kendra in kolkata, nasha mukti kendra in kolkata, premium rehab centre in kolkata, rehab center in kolkata, best rehab in kolkata",
    imagePrefix: "hero-services-",
    imageWidth: 1920,
    imageHeight: 945,
    imageAlt: "ASCEND Rehabilitation & De-Addiction Services in Kolkata",
    ogType: "website",
  },
  {
    outFile: "about.html",
    routePath: "/about",
    title: "About ASCEND – Best Rehabilitation Centre in Kolkata",
    description:
      "Learn about ASCEND, the licensed premium rehabilitation centre and best rehab in Kolkata for alcohol de-addiction, Nesha Mukti Kendra care, and psychiatric recovery.",
    keywords:
      "best rehabilitation centre in kolkata, best rehab in kolkata, premium rehabilitation centre in kolkata, premium rehab centre in kolkata, rehab center in kolkata",
    imagePrefix: "hero-about-",
    imageWidth: 1440,
    imageHeight: 810,
    imageAlt: "About ASCEND – Best Rehabilitation Centre in Kolkata",
    ogType: "website",
  },
  {
    outFile: "gallery.html",
    routePath: "/gallery",
    title: "Gallery – Premium Rehab Centre Facilities in Kolkata | ASCEND",
    description:
      "Explore the photo gallery of ASCEND, a premium rehabilitation centre in Kolkata. View consultation rooms, private & shared accommodation, common areas, and meals.",
    keywords:
      "premium rehab centre in kolkata, premium rehabilitation centre in kolkata, best rehabilitation centre in kolkata, rehab center in kolkata",
    imagePrefix: "hero-gallery-",
    imageWidth: 1920,
    imageHeight: 935,
    imageAlt: "ASCEND Premium Rehabilitation Centre Facilities Photo Gallery Kolkata",
    ogType: "website",
  },
  {
    outFile: "articles.html",
    routePath: "/articles",
    title: "De-Addiction & Rehabilitation Articles | ASCEND Kolkata",
    description:
      "Read recovery stories and expert insights from ASCEND, the best rehabilitation & de-addiction centre in Kolkata, covering Nesha Mukti Kendra care, 12-Step healing, and peer motivation.",
    keywords:
      "best de-addiction centre in kolkata, best rehab in kolkata, nesha mukti kendra in kolkata, rehab center in kolkata",
    imagePrefix: "lost_and_found_article-",
    imageWidth: 1000,
    imageHeight: 1000,
    imageAlt: "ASCEND Kolkata De-Addiction & Recovery Articles",
    ogType: "website",
  },
  {
    outFile: "faq.html",
    routePath: "/faq",
    title: "Rehab & Nesha Mukti Kendra FAQs | ASCEND Kolkata",
    description:
      "Frequently asked questions about ASCEND, the best rehabilitation & de-addiction centre in Kolkata: Nesha Mukti Kendra admissions, detox, costs, and 24/7 care.",
    keywords:
      "best rehabilitation centre in kolkata, best rehab in kolkata, best de-addiction centre in kolkata, nesha mukti kendra in kolkata, rehab center in kolkata",
    imageWidth: 1920,
    imageHeight: 1080,
    imageAlt: "Frequently Asked Questions – ASCEND Rehabilitation Centre Kolkata",
    ogType: "website",
  },
  {
    outFile: "contact.html",
    routePath: "/contact",
    title: "Contact Best Rehabilitation Centre in Kolkata | Salt Lake | ASCEND",
    description:
      "Contact ASCEND, FF3, FF Block, Sector 3, Kolkata – 700106. 24/7 helpline (+91 93318 68412) for best de-addiction centre, Nesha Mukti Kendra, and rehab admissions.",
    keywords:
      "best rehabilitation centre in kolkata, best de-addiction centre in kolkata, nesha mukti kendra in kolkata, rehab center in kolkata, premium rehab centre in kolkata",
    imagePrefix: "hero-contact-",
    imageWidth: 1920,
    imageHeight: 1028,
    imageAlt: "Contact ASCEND Rehabilitation Centre in Kolkata",
    ogType: "website",
  },
  {
    outFile: "services-rehabilitation.html",
    routePath: "/services/rehabilitation",
    title: "Premium In-House Rehabilitation in Kolkata | ASCEND Rehab",
    description:
      "Recognised as the best rehabilitation centre in West Bengal, our flagship residential programme offers 24/7 medical supervision, therapy, 12-Step recovery, and holistic care in Kolkata.",
    keywords:
      "premium in-house rehabilitation, best rehabilitation centre in kolkata, best rehab in kolkata, nesha mukti kendra in kolkata",
    imagePrefix: "service-rehabilitation-",
    imageWidth: 1200,
    imageHeight: 801,
    imageAlt: "Premium In-House Rehabilitation – ASCEND Kolkata",
    ogType: "website",
  },
  {
    outFile: "services-opd.html",
    routePath: "/services/opd",
    title: "Psychological & Psychiatric OPD in Kolkata | ASCEND Rehab",
    description:
      "Consult experienced MD neuropsychiatrists and RCI-registered clinical psychologists at ASCEND's Psychological & Psychiatric OPD in Salt Lake, Kolkata. Open Tue–Sun, 11 AM–8 PM. Call +91 79803 78158.",
    keywords:
      "psychological and psychiatric opd, psychiatrist in kolkata, psychiatrist in salt lake kolkata, clinical psychologist kolkata, stress management and anxiety clinic in kolkata, counselling centre kolkata, de-addiction opd kolkata",
    imagePrefix: "service-psychological-opd1-",
    imageWidth: 1200,
    imageHeight: 813,
    imageAlt: "Psychological & Psychiatric OPD – ASCEND Kolkata",
    ogType: "website",
  },
  {
    outFile: "services-daycare.html",
    routePath: "/services/daycare",
    title: "Post-Rehabilitation Daycare in Kolkata | ASCEND Rehab",
    description:
      "Structured post-rehabilitation daycare with relapse prevention training, life skills development, and peer support groups in Kolkata.",
    keywords:
      "post-rehabilitation daycare, relapse prevention kolkata, best rehab in kolkata",
    imagePrefix: "service-daycare-",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Post-Rehabilitation Daycare – ASCEND Kolkata",
    ogType: "website",
  },
  {
    outFile: "services-family.html",
    routePath: "/services/family",
    title: "Family Support & Counselling in Kolkata | ASCEND Rehab",
    description:
      "Family therapy sessions, addiction education, communication training, and boundary-setting guidance for families in Kolkata.",
    keywords:
      "family support counselling kolkata, addiction family therapy, best rehabilitation centre in kolkata",
    imagePrefix: "service-family-support-",
    imageWidth: 1200,
    imageHeight: 799,
    imageAlt: "Family Support & Counselling – ASCEND Kolkata",
    ogType: "website",
  },
  {
    outFile: "services-education.html",
    routePath: "/services/education",
    title: "Informal Education for Children in Kolkata | ASCEND Rehab",
    description:
      "Preventive substance-abuse awareness, interactive workshops, and peer mentoring programmes for children and young adults in Kolkata.",
    keywords:
      "informal education for children, substance abuse prevention kolkata, social awareness development",
    imagePrefix: "service-education-",
    imageWidth: 1400,
    imageHeight: 933,
    imageAlt: "Informal Education for Children – ASCEND Kolkata",
    ogType: "website",
  },
  {
    outFile: "articles-lost-found.html",
    routePath: "/articles/lost-found-journey-back-to-life",
    title: "Lost & Found – A Journey Back to Life | ASCEND Kolkata",
    description:
      "The powerful true story of Harsh's journey from drug-induced psychosis in Europe to finding clarity and purpose through holistic rehabilitation in Kolkata.",
    keywords:
      "recovery story kolkata, drug-induced psychosis rehabilitation, best rehabilitation centre in kolkata",
    imagePrefix: "lost_and_found_article-",
    imageWidth: 1000,
    imageHeight: 1000,
    imageAlt: "Lost & Found – A Journey Back to Life",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-04-22T00:00:00+05:30",
      modifiedTime: "2026-04-22T00:00:00+05:30",
      author: "Suman Bar",
      section: "Recovery & Rehabilitation",
      tags: ["Recovery", "Mental Health", "Wellness", "Success Stories"],
    },
  },
  {
    outFile: "articles-finding-freedom.html",
    routePath: "/articles/finding-freedom-through-de-addiction",
    title: "Finding Freedom Through De-addiction | ASCEND Kolkata",
    description:
      "Discover how the Narcotics Anonymous 'Basic Text' and the Twelve Steps provide a proven framework for sustainable de-addiction and emotional healing.",
    keywords:
      "de-addiction twelve steps, narcotics anonymous basic text, best de-addiction centre in kolkata",
    imagePrefix: "holistic_wellness_article-",
    imageWidth: 960,
    imageHeight: 1200,
    imageAlt: "Finding Freedom Through De-addiction",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-04-18T00:00:00+05:30",
      modifiedTime: "2026-04-18T00:00:00+05:30",
      author: "Sayam Sinha Roy",
      section: "Recovery & Rehabilitation",
      tags: ["Recovery", "Mental Health", "Wellness", "Success Stories"],
    },
  },
  {
    outFile: "articles-peer-motivators.html",
    routePath: "/articles/role-of-peer-motivators",
    title: "The Role of Peer Motivators | ASCEND Kolkata",
    description:
      "Explore how Peer Motivators—carefully handpicked individuals with lived experience—act as the bridge between struggle and stability at our premium rehabilitation centre.",
    keywords:
      "peer motivators rehabilitation, addiction recovery support kolkata, premium rehab centre in kolkata",
    imagePrefix: "family_support_article-",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "The Role of Peer Motivators",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-04-22T00:00:00+05:30",
      modifiedTime: "2026-04-22T00:00:00+05:30",
      author: "Rahul Chanda Sil",
      section: "Clinical Team",
      tags: ["Peer Motivators", "Recovery", "Empathy", "Mental Health"],
    },
  },
  {
    outFile: "articles-infrastructure.html",
    routePath: "/articles/ascend-infrastructure-healing-environment-kolkata",
    title: "Inside ASCEND's Infrastructure: A Healing Environment in Kolkata | ASCEND",
    description:
      "Discover how ASCEND's thoughtfully designed Salt Lake campus—with private suites, therapy rooms, gym, swimming pool, café, and landscaped gardens—supports calm, dignified recovery.",
    keywords:
      "ascend infrastructure kolkata, premium rehab facilities salt lake, luxury rehabilitation centre kolkata, rehab rooms kolkata",
    imagePrefix: "CommonArea1-",
    imageWidth: 1400,
    imageHeight: 933,
    imageAlt: "Inside ASCEND's Infrastructure: A Healing Environment in Kolkata",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-05-10T00:00:00+05:30",
      modifiedTime: "2026-05-10T00:00:00+05:30",
      author: "Rohan Roy",
      section: "Facility & Infrastructure",
      tags: ["Infrastructure", "Salt Lake Kolkata", "Accommodation", "Premium Rehab"],
    },
  },
  {
    outFile: "articles-west-bengal-rehab.html",
    routePath: "/articles/west-bengal-best-premium-rehab-centre",
    title: "Why ASCEND Is West Bengal's Best Premium Rehab Centre | ASCEND",
    description:
      "Licensed by the Government of West Bengal and recognized by the Government of India, see what makes ASCEND the most trusted premium rehabilitation centre in Kolkata and Eastern India.",
    keywords:
      "west bengal best premium rehab centre, best rehabilitation centre in west bengal, licensed de-addiction centre kolkata, best rehab in kolkata",
    imagePrefix: "CommonArea3-",
    imageWidth: 1400,
    imageHeight: 933,
    imageAlt: "Why ASCEND Is West Bengal's Best Premium Rehab Centre",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-05-18T00:00:00+05:30",
      modifiedTime: "2026-05-18T00:00:00+05:30",
      author: "Arjun Chatterjee",
      section: "Facility & Infrastructure",
      tags: ["West Bengal Rehab", "Licensed Centre", "De-addiction", "Confidentiality"],
    },
  },
  {
    outFile: "articles-clinical-team.html",
    routePath: "/articles/experienced-psychiatrists-psychologists-general-physician-kolkata",
    title: "Our Clinical Team: Experienced Psychiatrists, Psychologists & General Physician | ASCEND",
    description:
      "Meet the MD psychiatrists, M.Phil clinical psychologists, general physician, and veteran peer motivators who lead evidence-based addiction and mental health care at ASCEND Kolkata.",
    keywords:
      "experienced psychiatrists in kolkata, clinical psychologists kolkata, general physician rehab kolkata, dual diagnosis treatment kolkata",
    imagePrefix: "Doctor Consultation7-",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Our Clinical Team: Experienced Psychiatrists, Psychologists & General Physician",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-06-02T00:00:00+05:30",
      modifiedTime: "2026-06-02T00:00:00+05:30",
      author: "Sourav Banerjee",
      section: "Clinical Team",
      tags: ["Psychiatrists", "Clinical Psychologists", "General Physician", "Dual Diagnosis"],
    },
  },
  {
    outFile: "articles-wfh-support.html",
    routePath: "/articles/working-professionals-wfh-rehab-mobile-laptop-allowed",
    title: "Work-From-Home in Rehab: How Professionals Stay Connected at ASCEND | ASCEND",
    description:
      "At ASCEND Kolkata, working professionals and students can continue remote work or studies during recovery—with laptops, mobile phones, high-speed Wi-Fi, and dedicated schedule windows.",
    keywords:
      "work from home rehab kolkata, laptop allowed rehabilitation centre india, working professionals de-addiction kolkata, executive rehab salt lake",
    imagePrefix: "wfh_rehab_article-",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Work-From-Home in Rehab: How Professionals Stay Connected at ASCEND",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-06-14T00:00:00+05:30",
      modifiedTime: "2026-06-14T00:00:00+05:30",
      author: "Ritwik Mukherjee",
      section: "Programmes & Care",
      tags: ["Work From Home", "Working Professionals", "Laptop Allowed", "Confidential Rehab"],
    },
  },
  {
    outFile: "articles-rehab-programme.html",
    routePath: "/articles/well-designed-rehabilitation-programme-individual-recreation-group-counselling",
    title: "Inside Our Rehabilitation Programme: Individual Therapy, Recreation & Group Counselling | ASCEND",
    description:
      "Explore how ASCEND's structured daily rehabilitation programme blends individual therapy, group counselling, 12-Step sessions, nutritious meals, and holistic recreation for lasting recovery.",
    keywords:
      "structured rehabilitation programme kolkata, individual therapy group counselling rehab, holistic recreation rehab centre, best de-addiction programme west bengal",
    imagePrefix: "Doctor Consultation5-",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Inside Our Rehabilitation Programme: Individual Therapy, Recreation & Group Counselling",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-06-24T00:00:00+05:30",
      modifiedTime: "2026-06-24T00:00:00+05:30",
      author: "Anirban Sengupta",
      section: "Programmes & Care",
      tags: ["Individual Therapy", "Group Counselling", "Recreation", "12-Step Programme"],
    },
  },
  {
    outFile: "articles-best-rehab-kolkata.html",
    routePath: "/articles/why-ascend-kolkata-best-rehabilitation-centre",
    title: "Why ASCEND Is Kolkata's Best Rehabilitation Centre | ASCEND",
    description:
      "Discover what sets ASCEND in Salt Lake apart as the best rehabilitation centre in Kolkata—combining government licensing, MD psychiatrists, 24/7 residential care, and 15+ years of proven recovery outcomes.",
    keywords:
      "best rehabilitation centre in kolkata, best rehab in kolkata, rehab center in kolkata, premium rehabilitation centre in kolkata, ascend salt lake",
    imagePrefix: "best_rehab_kolkata_article-",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Why ASCEND Is Kolkata's Best Rehabilitation Centre",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-07-05T00:00:00+05:30",
      modifiedTime: "2026-07-05T00:00:00+05:30",
      author: "Debdeep Chakraborty",
      section: "De-addiction & Rehab",
      tags: ["Best Rehab Kolkata", "Salt Lake Rehab", "Licensed Centre", "24/7 Care"],
    },
  },
  {
    outFile: "articles-alcohol-rehab-kolkata.html",
    routePath: "/articles/alcohol-rehabilitation-centre-kolkata-detox-recovery",
    title: "Alcohol Rehabilitation Centre in Kolkata: Safe Detox & Sobriety | ASCEND",
    description:
      "Looking for a trusted alcohol rehabilitation centre in Kolkata? Learn how ASCEND's medically supervised alcohol detox, psychiatric therapy, and 12-Step care help individuals break free safely.",
    keywords:
      "alcohol rehabilitation centre in kolkata, alcohol de-addiction centre in kolkata, alcohol detox kolkata, best alcohol rehab salt lake",
    imagePrefix: "alcohol_rehab_article-",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Alcohol Rehabilitation Centre in Kolkata: Safe Detox & Sobriety",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-07-18T00:00:00+05:30",
      modifiedTime: "2026-07-18T00:00:00+05:30",
      author: "Subhajit Dasgupta",
      section: "De-addiction & Rehab",
      tags: ["Alcohol Rehab Kolkata", "Medical Detox", "Sobriety", "Relapse Prevention"],
    },
  },
  {
    outFile: "articles-nesha-mukti-kendra.html",
    routePath: "/articles/nesha-nasha-mukti-kendra-kolkata-salt-lake",
    title: "Nesha & Nasha Mukti Kendra in Kolkata: Compassionate Recovery Care | ASCEND",
    description:
      "Searching for a reliable Nesha or Nasha Mukti Kendra in Kolkata? See how ASCEND replaces outdated confinement models with licensed medical care, respect, and family involvement in Salt Lake.",
    keywords:
      "nesha mukti kendra in kolkata, nasha mukti kendra in kolkata, nasha mukti kendra salt lake, best nesha mukti kendra west bengal",
    imagePrefix: "nasha_mukti_kendra_article-",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Nesha & Nasha Mukti Kendra in Kolkata: Compassionate Recovery Care",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-08-04T00:00:00+05:30",
      modifiedTime: "2026-08-04T00:00:00+05:30",
      author: "Kaustav Bhattacharya",
      section: "De-addiction & Rehab",
      tags: ["Nesha Mukti Kendra", "Nasha Mukti Kendra Kolkata", "Family Support", "Licensed Care"],
    },
  },
  {
    outFile: "articles-best-deaddiction-centre.html",
    routePath: "/articles/best-de-addiction-centre-kolkata-medical-detox-care",
    title: "Best De-Addiction Centre in Kolkata: Complete Medical & Therapy Care | ASCEND",
    description:
      "Comprehensive guide to choosing the best de-addiction centre in Kolkata—covering drug & substance detox, dual-diagnosis psychiatry, behavioural addictions, and long-term relapse prevention.",
    keywords:
      "best de-addiction centre in kolkata, detoxification center in kolkata, drug de-addiction centre kolkata, de-addiction treatment salt lake",
    imagePrefix: "deaddiction_centre_article-",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Best De-Addiction Centre in Kolkata: Complete Medical & Therapy Care",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-08-16T00:00:00+05:30",
      modifiedTime: "2026-08-16T00:00:00+05:30",
      author: "Pratik Ghosh",
      section: "De-addiction & Rehab",
      tags: ["De-addiction Centre Kolkata", "Detoxification", "Dual Diagnosis", "Drug Rehab"],
    },
  },
  {
    outFile: "articles-ascend-best-rehab-kolkata.html",
    routePath: "/articles/ascend-the-best-rehabilitation-centre-in-kolkata",
    title: "ASCEND – The Best Rehabilitation Centre in Kolkata",
    description:
      "A complete family guide to ASCEND, recognized as the best rehabilitation centre in Kolkata—offering government-licensed care, senior psychiatrists, 24/7 residential support, and serene Salt Lake living.",
    keywords:
      "ascend best rehabilitation centre in kolkata, best rehabilitation centre in kolkata, best rehab in kolkata, premium rehab centre kolkata, residential rehabilitation salt lake",
    imagePrefix: "ascend_best_rehab_kolkata_guide-",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "ASCEND – The Best Rehabilitation Centre in Kolkata",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-09-08T00:00:00+05:30",
      modifiedTime: "2026-09-08T00:00:00+05:30",
      author: "Soumyadeep Dutta",
      section: "De-addiction & Rehab",
      tags: ["Best Rehabilitation Centre Kolkata", "Salt Lake Rehab", "Residential Recovery", "12-Step Care"],
    },
  },
  {
    outFile: "articles-ascend-addiction-treatment.html",
    routePath: "/articles/ascend-addiction-treatment-centre-in-kolkata",
    title: "ASCEND – Addiction Treatment Centre in Kolkata",
    description:
      "Discover how ASCEND serves as a specialized addiction treatment centre in Kolkata—delivering medically supervised detox, dual-diagnosis therapy, 12-Step recovery, and long-term relapse prevention.",
    keywords:
      "ascend addiction treatment centre in kolkata, addiction treatment centre in kolkata, substance abuse treatment kolkata, drug and alcohol treatment salt lake",
    imagePrefix: "ascend_addiction_treatment_kolkata-",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "ASCEND – Addiction Treatment Centre in Kolkata",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-09-22T00:00:00+05:30",
      modifiedTime: "2026-09-22T00:00:00+05:30",
      author: "Niladri Roy Chowdhury",
      section: "De-addiction & Rehab",
      tags: ["Addiction Treatment Kolkata", "Medical Detoxification", "Dual Diagnosis", "Relapse Prevention"],
    },
  },
  {
    outFile: "articles-opd-kolkata.html",
    routePath: "/articles/psychological-psychiatric-opd-kolkata-salt-lake-guide",
    title: "Psychological & Psychiatric OPD in Kolkata: Complete Outpatient Care Guide | ASCEND",
    description:
      "Consult senior MD neuropsychiatrists and RCI-registered clinical psychologists at ASCEND's Psychological & Psychiatric OPD in Salt Lake, Kolkata—for anxiety, depression, stress, marital therapy, and early de-addiction without inpatient admission.",
    keywords:
      "psychological and psychiatric opd in kolkata, psychiatrist in salt lake kolkata, clinical psychologist kolkata, stress management and anxiety clinic in kolkata, counselling centre kolkata, de-addiction opd kolkata",
    imagePrefix: "service-outpatient-opd-",
    imageWidth: 1477,
    imageHeight: 1066,
    imageAlt: "Psychological & Psychiatric OPD in Kolkata: Complete Outpatient Care Guide",
    ogType: "article",
    articleMeta: {
      publishedTime: "2026-12-26T00:00:00+05:30",
      modifiedTime: "2026-12-26T00:00:00+05:30",
      author: "Dr. Suparna Roy Chatterjee",
      section: "Programmes & Care",
      tags: ["Psychiatric OPD Kolkata", "Clinical Psychologist", "Mental Health Care", "Outpatient Counselling"],
    },
  },
];

const escapeHtmlAttr = (str: string) =>
  str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

function ogStaticPagesPlugin(): Plugin {
  let outDir = "dist";

  return {
    name: "vite-og-static-pages",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir || "dist";
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, outDir);
      const indexHtmlPath = path.join(distDir, "index.html");
      if (!fs.existsSync(indexHtmlPath)) return;

      const baseHtml = fs.readFileSync(indexHtmlPath, "utf-8");
      const assetsDir = path.join(distDir, "assets");
      const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];

      const ogDir = path.join(distDir, "og");
      fs.mkdirSync(ogDir, { recursive: true });

      for (const route of OG_ROUTES) {
        const matchedAsset = route.imagePrefix
          ? assetFiles.find((f) => f.startsWith(route.imagePrefix!) && /\.(jpe?g|png)$/i.test(f))
          : undefined;
        const ogImageUrl = matchedAsset
          ? `${SITE_ORIGIN}/assets/${matchedAsset}`
          : `${SITE_ORIGIN}/hero-home.jpg`;
        const ogImageType = ogImageUrl.toLowerCase().endsWith(".png") ? "image/png" : "image/jpeg";
        const canonicalUrl = `${SITE_ORIGIN}${route.routePath}`;

        const escapedTitle = escapeHtmlAttr(route.title);
        const escapedDesc = escapeHtmlAttr(route.description);
        const escapedKeywords = escapeHtmlAttr(route.keywords);
        const escapedAlt = escapeHtmlAttr(route.imageAlt);

        let html = baseHtml;
        // Remove home-page hero preload on secondary routes to avoid wasted bandwidth / unused preload warnings
        html = html.replace(
          /\s*<!-- Preload Responsive LCP Hero Image[\s\S]*?<link\s+rel="preload"\s+as="image"[\s\S]*?href="\/hero-home\.webp"[\s\S]*?\/>/,
          ""
        );
        if (route.ogType === "article" && matchedAsset) {
          html = html.replace(
            "</head>",
            `    <link rel="preload" as="image" href="/assets/${matchedAsset}" fetchpriority="high" />\n  </head>`
          );
        }
        html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`);
        html = html.replace(
          /<meta name="description" content="[^"]*"\s*\/?>/,
          `<meta name="description" content="${escapedDesc}" />`
        );
        html = html.replace(
          /<meta name="keywords" content="[^"]*"\s*\/?>/,
          `<meta name="keywords" content="${escapedKeywords}" />`
        );
        html = html.replace(
          /<link rel="canonical" href="[^"]*"\s*\/?>/,
          `<link rel="canonical" href="${canonicalUrl}" />`
        );
        html = html.replace(
          /<meta property="og:type" content="[^"]*"\s*\/?>/,
          `<meta property="og:type" content="${route.ogType}" />`
        );
        html = html.replace(
          /<meta property="og:url" content="[^"]*"\s*\/?>/,
          `<meta property="og:url" content="${canonicalUrl}" />`
        );
        html = html.replace(
          /<meta property="og:title" content="[^"]*"\s*\/?>/,
          `<meta property="og:title" content="${escapedTitle}" />`
        );
        html = html.replace(
          /<meta property="og:description" content="[^"]*"\s*\/?>/,
          `<meta property="og:description" content="${escapedDesc}" />`
        );
        html = html.replace(
          /<meta property="og:image" content="[^"]*"\s*\/?>/,
          `<meta property="og:image" content="${ogImageUrl}" />`
        );
        html = html.replace(
          /<meta property="og:image:secure_url" content="[^"]*"\s*\/?>/,
          `<meta property="og:image:secure_url" content="${ogImageUrl}" />`
        );
        html = html.replace(
          /<meta property="og:image:type" content="[^"]*"\s*\/?>/,
          `<meta property="og:image:type" content="${ogImageType}" />`
        );
        html = html.replace(
          /<meta property="og:image:width" content="[^"]*"\s*\/?>/,
          `<meta property="og:image:width" content="${route.imageWidth}" />`
        );
        html = html.replace(
          /<meta property="og:image:height" content="[^"]*"\s*\/?>/,
          `<meta property="og:image:height" content="${route.imageHeight}" />`
        );
        html = html.replace(
          /<meta property="og:image:alt" content="[^"]*"\s*\/?>/,
          `<meta property="og:image:alt" content="${escapedAlt}" />`
        );
        html = html.replace(
          /<meta name="twitter:url" content="[^"]*"\s*\/?>/,
          `<meta name="twitter:url" content="${canonicalUrl}" />`
        );
        html = html.replace(
          /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
          `<meta name="twitter:title" content="${escapedTitle}" />`
        );
        html = html.replace(
          /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
          `<meta name="twitter:description" content="${escapedDesc}" />`
        );
        html = html.replace(
          /<meta name="twitter:image" content="[^"]*"\s*\/?>/,
          `<meta name="twitter:image" content="${ogImageUrl}" />`
        );
        html = html.replace(
          /<meta name="twitter:image:alt" content="[^"]*"\s*\/?>/,
          `<meta name="twitter:image:alt" content="${escapedAlt}" />`
        );

        if (route.ogType === "article" && route.articleMeta) {
          const articleTags = [
            `<meta property="article:published_time" content="${route.articleMeta.publishedTime}" />`,
            `<meta property="article:modified_time" content="${route.articleMeta.modifiedTime}" />`,
            `<meta property="article:author" content="${escapeHtmlAttr(route.articleMeta.author)}" />`,
            `<meta property="article:section" content="${escapeHtmlAttr(route.articleMeta.section)}" />`,
            ...route.articleMeta.tags.map(
              (tag) => `<meta property="article:tag" content="${escapeHtmlAttr(tag)}" />`
            ),
          ].join("\n    ");
          html = html.replace("</head>", `    ${articleTags}\n  </head>`);
        }

        fs.writeFileSync(path.join(ogDir, route.outFile), html, "utf-8");
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    ViteImageOptimizer({
      png: { quality: 80 },
      jpeg: { quality: 80 },
      jpg: { quality: 80 },
      webp: { quality: 80 },
    }),
    ogStaticPagesPlugin(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "es2020",
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
          icons: ["lucide-react"],
        },
      },
    },
  },
}));
