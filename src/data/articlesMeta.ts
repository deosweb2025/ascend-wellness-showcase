// src/data/articles.ts
import lostFoundImg from "@/assets/articles/lost_and_found_article.jpg";
import freedomImg from "@/assets/articles/holistic_wellness_article.jpeg";
import peerMotivatorsImg from "@/assets/articles/family_support_article.jpeg";
import infrastructureImg from "@/assets/AddPhotos/CommonArea1.jpg";
import westBengalRehabImg from "@/assets/AddPhotos/CommonArea3.jpg";
import clinicalTeamImg from "@/assets/AddPhotos/Doctor Consultation7.jpg";
import wfhSupportImg from "@/assets/articles/wfh_rehab_article.jpg";
import programmeImg from "@/assets/AddPhotos/Doctor Consultation5.jpg";
import bestRehabKolkataImg from "@/assets/articles/best_rehab_kolkata_article.jpg";
import alcoholRehabImg from "@/assets/articles/alcohol_rehab_article.jpg";
import nashaMuktiImg from "@/assets/articles/nasha_mukti_kendra_article.jpg";
import deaddictionCentreImg from "@/assets/articles/deaddiction_centre_article.jpg";
import ascendBestRehabGuideImg from "@/assets/articles/ascend_best_rehab_kolkata_guide.jpg";
import ascendAddictionTreatmentImg from "@/assets/articles/ascend_addiction_treatment_kolkata.jpg";
import opdGuideImg from "@/assets/Service/service-outpatient-opd.jpg";
import authorArjun from "@/assets/authors/author-arjun.webp";
import authorSourav from "@/assets/authors/author-sourav.webp";
import authorRitwik from "@/assets/authors/author-ritwik.webp";
import authorAnirban from "@/assets/authors/author-anirban.webp";
import authorSuman from "@/assets/authors/author-suman.webp";
import authorSayam from "@/assets/authors/author-sayam.webp";
import authorRahul from "@/assets/authors/author-rahul.webp";
import authorRohan from "@/assets/authors/author-rohan.webp";
import authorDebdeep from "@/assets/authors/author-debdeep.webp";
import authorSubhajit from "@/assets/authors/author-subhajit.webp";
import authorKaustav from "@/assets/authors/author-kaustav.webp";
import authorPratik from "@/assets/authors/author-pratik.webp";
import authorSoumyadeep from "@/assets/authors/author-soumyadeep.webp";
import authorNiladri from "@/assets/authors/author-niladri.webp";
import authorDrSuparna from "@/assets/authors/author-dr-suparna.webp";

export type ArticleCategory =
  | "De-addiction & Rehab"
  | "Recovery Stories"
  | "Facility & Infrastructure"
  | "Clinical Team"
  | "Programmes & Care";

export interface ArticleSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  tags: string[];
  keywords: string;
  readTime: number;
  date: string;
  author: string;
  authorAvatar: string;
  image: string;
  ogImageWidth: number;
  ogImageHeight: number;
  featured?: boolean;
}

export const articlesMeta: ArticleSummary[] = [
  {
    id: "1",
    slug: "lost-found-journey-back-to-life",
    title: "Lost & Found – A Journey Back to Life",
    excerpt:
      "The powerful true story of Harsh's journey from drug-induced psychosis in Europe to finding clarity and purpose through holistic rehabilitation in Kolkata.",
    
    category: "Recovery Stories",
    tags: ["Recovery", "Mental Health", "Holistic Care", "Success Stories"],
    keywords:
      "recovery story kolkata, drug-induced psychosis rehabilitation, best rehabilitation centre in kolkata, holistic addiction recovery",
    readTime: 10,
    date: "April 22, 2026",
    author: "Suman Bar",
    authorAvatar: authorSuman,
    image: lostFoundImg,
    ogImageWidth: 1000,
    ogImageHeight: 1000,
    featured: true,
  
  },
  {
    id: "2",
    slug: "finding-freedom-through-de-addiction",
    title: "Finding Freedom Through De-addiction",
    excerpt:
      "Discover how the Narcotics Anonymous 'Basic Text' and the Twelve Steps provide a proven framework for sustainable de-addiction and emotional healing.",
    
    category: "Programmes & Care",
    tags: ["De-addiction", "12-Step Model", "Fellowship", "Wellness"],
    keywords:
      "de-addiction twelve steps, narcotics anonymous basic text, best de-addiction centre in kolkata, recovery programme",
    readTime: 7,
    date: "April 18, 2026",
    author: "Sayam Sinha Roy",
    authorAvatar: authorSayam,
    image: freedomImg,
    ogImageWidth: 960,
    ogImageHeight: 1200,
    featured: true,
  
  },
  {
    id: "3",
    slug: "role-of-peer-motivators",
    title: "The Role of Peer Motivators",
    excerpt:
      "Explore how Peer Motivators—carefully handpicked individuals with lived experience—act as the bridge between struggle and stability at our premium rehabilitation centre.",
    
    category: "Clinical Team",
    tags: ["Peer Motivators", "Recovery", "Empathy", "Mental Health"],
    keywords:
      "peer motivators rehabilitation, addiction recovery support kolkata, premium rehab centre in kolkata",
    readTime: 8,
    date: "April 22, 2026",
    author: "Rahul Chanda Sil",
    authorAvatar: authorRahul,
    image: peerMotivatorsImg,
    ogImageWidth: 1200,
    ogImageHeight: 800,
    featured: true,
  
  },
  {
    id: "4",
    slug: "ascend-infrastructure-healing-environment-kolkata",
    title: "Inside ASCEND's Infrastructure: A Healing Environment in Kolkata",
    excerpt:
      "Discover how ASCEND's thoughtfully designed Salt Lake campus—with private suites, therapy rooms, gym, swimming pool, café, and landscaped gardens—supports calm, dignified recovery.",
    
    category: "Facility & Infrastructure",
    tags: ["Infrastructure", "Salt Lake Kolkata", "Accommodation", "Premium Rehab"],
    keywords:
      "ascend infrastructure kolkata, premium rehab facilities salt lake, luxury rehabilitation centre kolkata, rehab rooms kolkata",
    readTime: 6,
    date: "May 10, 2026",
    author: "Rohan Roy",
    authorAvatar: authorRohan,
    image: infrastructureImg,
    ogImageWidth: 1400,
    ogImageHeight: 933,
    featured: true,
  
  },
  {
    id: "5",
    slug: "west-bengal-best-premium-rehab-centre",
    title: "Why ASCEND Is West Bengal's Best Premium Rehab Centre",
    excerpt:
      "Licensed by the Government of West Bengal and recognized by the Government of India, see what makes ASCEND the most trusted premium rehabilitation centre in Kolkata and Eastern India.",
    
    category: "Facility & Infrastructure",
    tags: ["West Bengal Rehab", "Licensed Centre", "De-addiction", "Confidentiality"],
    keywords:
      "west bengal best premium rehab centre, best rehabilitation centre in west bengal, licensed de-addiction centre kolkata, best rehab in kolkata",
    readTime: 6,
    date: "May 18, 2026",
    author: "Arjun Chatterjee",
    authorAvatar: authorArjun,
    image: westBengalRehabImg,
    ogImageWidth: 1400,
    ogImageHeight: 933,
    featured: true,
  
  },
  {
    id: "6",
    slug: "experienced-psychiatrists-psychologists-general-physician-kolkata",
    title: "Our Clinical Team: Experienced Psychiatrists, Psychologists & General Physician",
    excerpt:
      "Meet the MD psychiatrists, M.Phil clinical psychologists, general physician, and veteran peer motivators who lead evidence-based addiction and mental health care at ASCEND Kolkata.",
    
    category: "Clinical Team",
    tags: ["Psychiatrists", "Clinical Psychologists", "General Physician", "Dual Diagnosis"],
    keywords:
      "experienced psychiatrists in kolkata, clinical psychologists kolkata, general physician rehab kolkata, dual diagnosis treatment kolkata",
    readTime: 6,
    date: "June 02, 2026",
    author: "Sourav Banerjee",
    authorAvatar: authorSourav,
    image: clinicalTeamImg,
    ogImageWidth: 1200,
    ogImageHeight: 675,
    featured: true,
  
  },
  {
    id: "7",
    slug: "working-professionals-wfh-rehab-mobile-laptop-allowed",
    title: "Work-From-Home in Rehab: How Professionals Stay Connected at ASCEND",
    excerpt:
      "At ASCEND Kolkata, working professionals and students can continue remote work or studies during recovery—with laptops, mobile phones, high-speed Wi-Fi, and dedicated schedule windows.",
    
    category: "Programmes & Care",
    tags: ["Work From Home", "Working Professionals", "Laptop Allowed", "Confidential Rehab"],
    keywords:
      "work from home rehab kolkata, laptop allowed rehabilitation centre india, working professionals de-addiction kolkata, executive rehab salt lake",
    readTime: 5,
    date: "June 14, 2026",
    author: "Ritwik Mukherjee",
    authorAvatar: authorRitwik,
    image: wfhSupportImg,
    ogImageWidth: 1200,
    ogImageHeight: 675,
    featured: true,
  
  },
  {
    id: "8",
    slug: "well-designed-rehabilitation-programme-individual-recreation-group-counselling",
    title: "Inside Our Rehabilitation Programme: Individual Therapy, Recreation & Group Counselling",
    excerpt:
      "Explore how ASCEND's structured daily rehabilitation programme blends individual therapy, group counselling, 12-Step sessions, nutritious meals, and holistic recreation for lasting recovery.",
    
    category: "Programmes & Care",
    tags: ["Individual Therapy", "Group Counselling", "Recreation", "12-Step Programme"],
    keywords:
      "structured rehabilitation programme kolkata, individual therapy group counselling rehab, holistic recreation rehab centre, best de-addiction programme west bengal",
    readTime: 7,
    date: "June 24, 2026",
    author: "Anirban Sengupta",
    authorAvatar: authorAnirban,
    image: programmeImg,
    ogImageWidth: 1200,
    ogImageHeight: 675,
    featured: true,
  
  },
  {
    id: "9",
    slug: "why-ascend-kolkata-best-rehabilitation-centre",
    title: "Why ASCEND Is Kolkata's Best Rehabilitation Centre",
    excerpt:
      "Discover what sets ASCEND in Salt Lake apart as the best rehabilitation centre in Kolkata—combining government licensing, MD psychiatrists, 24/7 residential care, and 15+ years of proven recovery outcomes.",
    
    category: "De-addiction & Rehab",
    tags: ["Best Rehab Kolkata", "Salt Lake Rehab", "Licensed Centre", "24/7 Care"],
    keywords:
      "best rehabilitation centre in kolkata, best rehab in kolkata, rehab center in kolkata, premium rehabilitation centre in kolkata, ascend salt lake",
    readTime: 6,
    date: "July 05, 2026",
    author: "Debdeep Chakraborty",
    authorAvatar: authorDebdeep,
    image: bestRehabKolkataImg,
    ogImageWidth: 1200,
    ogImageHeight: 675,
    featured: true,
  
  },
  {
    id: "10",
    slug: "alcohol-rehabilitation-centre-kolkata-detox-recovery",
    title: "Alcohol Rehabilitation Centre in Kolkata: Safe Detox & Sobriety",
    excerpt:
      "Looking for a trusted alcohol rehabilitation centre in Kolkata? Learn how ASCEND's medically supervised alcohol detox, psychiatric therapy, and 12-Step care help individuals break free safely.",
    
    category: "De-addiction & Rehab",
    tags: ["Alcohol Rehab Kolkata", "Medical Detox", "Sobriety", "Relapse Prevention"],
    keywords:
      "alcohol rehabilitation centre in kolkata, alcohol de-addiction centre in kolkata, alcohol detox kolkata, best alcohol rehab salt lake",
    readTime: 6,
    date: "July 18, 2026",
    author: "Subhajit Dasgupta",
    authorAvatar: authorSubhajit,
    image: alcoholRehabImg,
    ogImageWidth: 1200,
    ogImageHeight: 675,
    featured: true,
  
  },
  {
    id: "11",
    slug: "nesha-nasha-mukti-kendra-kolkata-salt-lake",
    title: "Nesha & Nasha Mukti Kendra in Kolkata: Compassionate Recovery Care",
    excerpt:
      "Searching for a reliable Nesha or Nasha Mukti Kendra in Kolkata? See how ASCEND replaces outdated confinement models with licensed medical care, respect, and family involvement in Salt Lake.",
    
    category: "De-addiction & Rehab",
    tags: ["Nesha Mukti Kendra", "Nasha Mukti Kendra Kolkata", "Family Support", "Licensed Care"],
    keywords:
      "nesha mukti kendra in kolkata, nasha mukti kendra in kolkata, nasha mukti kendra salt lake, best nesha mukti kendra west bengal",
    readTime: 6,
    date: "August 04, 2026",
    author: "Kaustav Bhattacharya",
    authorAvatar: authorKaustav,
    image: nashaMuktiImg,
    ogImageWidth: 1200,
    ogImageHeight: 675,
    featured: true,
  
  },
  {
    id: "12",
    slug: "best-de-addiction-centre-kolkata-medical-detox-care",
    title: "Best De-Addiction Centre in Kolkata: Complete Medical & Therapy Care",
    excerpt:
      "Comprehensive guide to choosing the best de-addiction centre in Kolkata—covering drug & substance detox, dual-diagnosis psychiatry, behavioural addictions, and long-term relapse prevention.",
    
    category: "De-addiction & Rehab",
    tags: ["De-addiction Centre Kolkata", "Detoxification", "Dual Diagnosis", "Drug Rehab"],
    keywords:
      "best de-addiction centre in kolkata, detoxification center in kolkata, drug de-addiction centre kolkata, de-addiction treatment salt lake",
    readTime: 6,
    date: "August 16, 2026",
    author: "Pratik Ghosh",
    authorAvatar: authorPratik,
    image: deaddictionCentreImg,
    ogImageWidth: 1200,
    ogImageHeight: 675,
    featured: true,
  
  },
  {
    id: "13",
    slug: "ascend-the-best-rehabilitation-centre-in-kolkata",
    title: "ASCEND – The Best Rehabilitation Centre in Kolkata",
    excerpt:
      "A complete family guide to ASCEND, recognized as the best rehabilitation centre in Kolkata—offering government-licensed care, senior psychiatrists, 24/7 residential support, and serene Salt Lake living.",
    
    category: "De-addiction & Rehab",
    tags: ["Best Rehabilitation Centre Kolkata", "Salt Lake Rehab", "Residential Recovery", "12-Step Care"],
    keywords:
      "ascend best rehabilitation centre in kolkata, best rehabilitation centre in kolkata, best rehab in kolkata, premium rehab centre kolkata, residential rehabilitation salt lake",
    readTime: 7,
    date: "September 08, 2026",
    author: "Soumyadeep Dutta",
    authorAvatar: authorSoumyadeep,
    image: ascendBestRehabGuideImg,
    ogImageWidth: 1200,
    ogImageHeight: 675,
    featured: true,
  
  },
  {
    id: "14",
    slug: "ascend-addiction-treatment-centre-in-kolkata",
    title: "ASCEND – Addiction Treatment Centre in Kolkata",
    excerpt:
      "Discover how ASCEND serves as a specialized addiction treatment centre in Kolkata—delivering medically supervised detox, dual-diagnosis therapy, 12-Step recovery, and long-term relapse prevention.",
    
    category: "De-addiction & Rehab",
    tags: ["Addiction Treatment Kolkata", "Medical Detoxification", "Dual Diagnosis", "Relapse Prevention"],
    keywords:
      "ascend addiction treatment centre in kolkata, addiction treatment centre in kolkata, substance abuse treatment kolkata, drug and alcohol treatment salt lake",
    readTime: 7,
    date: "September 22, 2026",
    author: "Niladri Roy Chowdhury",
    authorAvatar: authorNiladri,
    image: ascendAddictionTreatmentImg,
    ogImageWidth: 1200,
    ogImageHeight: 675,
    featured: true,
  
  },
  {
    id: "15",
    slug: "psychological-psychiatric-opd-kolkata-salt-lake-guide",
    title: "Psychological & Psychiatric OPD in Kolkata: Complete Outpatient Care Guide",
    excerpt:
      "Consult senior MD neuropsychiatrists and RCI-registered clinical psychologists at ASCEND's Psychological & Psychiatric OPD in Salt Lake, Kolkata—for anxiety, depression, stress, marital therapy, and early de-addiction without inpatient admission.",
    
    category: "Programmes & Care",
    tags: ["Psychiatric OPD Kolkata", "Clinical Psychologist", "Mental Health Care", "Outpatient Counselling"],
    keywords:
      "psychological and psychiatric opd in kolkata, psychiatrist in salt lake kolkata, clinical psychologist kolkata, stress management and anxiety clinic in kolkata, counselling centre kolkata, de-addiction opd kolkata",
    readTime: 9,
    date: "December 26, 2026",
    author: "Dr. Suparna Roy Chatterjee",
    authorAvatar: authorDrSuparna,
    image: opdGuideImg,
    ogImageWidth: 1477,
    ogImageHeight: 1066,
    featured: true,
  
  },
];
