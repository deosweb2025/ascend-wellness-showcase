import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Brain,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  ExternalLink,
  FileCheck2,
  HeartHandshake,
  Languages,
  Lock,
  MapPin,
  MessageCircle,
  MessageSquareHeart,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";
import { PageLayout } from "@/components/layout";
import { OPD_BOOKING_URL } from "@/lib/constants";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { doctors, psychologists, type TeamAssociate } from "@/data/team";
import { services } from "@/data/services";

import opdReceptionImg from "@/assets/Service/service-outpatient-opd.jpg";
import opdWaitingImg from "@/assets/Service/service-psychological-opd1.jpeg";
import individualCounsellingImg from "@/assets/AddPhotos/Doctor Consultation2.jpg";
import consultationDeskImg from "@/assets/AddPhotos/Doctor Consultation5.jpg";
import familyLoungeImg from "@/assets/AddPhotos/CommonArea4.jpg";

type TeamFilter = "all" | "doctors" | "psychologists";

const OPD_PHONE_E164 = "+917980378158";
const OPD_PHONE_WHATSAPP = "917980378158";
const OPD_PHONE_DISPLAY = "+91 79803 78158";
const OPD_WHATSAPP_URL = `https://wa.me/${OPD_PHONE_WHATSAPP}?text=${encodeURIComponent(
  "Hello, I would like to book an OPD consultation at ASCEND Kolkata."
)}`;
const OPD_GOOGLE_PROFILE_URL = "https://share.google/vxV4c5YYN7v5dlu7E";

const conditionsTreated = [
  {
    icon: Brain,
    title: "Depression & Mood Disorders",
    subtitle: "Clinical Depression, Burnout & Bipolar Care",
    description:
      "Persistent low mood, loss of motivation, emotional exhaustion, mood fluctuations, and unresolved grief managed through structured psychotherapy and psychiatric evaluation.",
    points: [
      "Major depressive episodes & dysthymia",
      "Bipolar spectrum mood stabilisation",
      "Post-burnout emotional recovery",
    ],
  },
  {
    icon: Activity,
    title: "Anxiety, Panic & Chronic Stress",
    subtitle: "Stress Management & Sleep Restoration",
    description:
      "Evidence-based clinical relief for occupational overstress, panic attacks, phobias, obsessive-compulsive thoughts, and chronic insomnia disrupting daily functioning.",
    points: [
      "Generalised anxiety & panic disorder",
      "Obsessive-compulsive disorder (OCD)",
      "Chronic stress & sleep disturbances",
    ],
  },
  {
    icon: HeartHandshake,
    title: "Marital & Family Disharmony",
    subtitle: "Couples Mediation & Caregiver Guidance",
    description:
      "Non-judgmental therapeutic sessions in our dedicated Family Lounge to resolve recurring domestic conflict, rebuild communication, and help relatives establish healthy boundaries.",
    points: [
      "Couples communication & trust repair",
      "Caregiver strain & emotional guidance",
      "Healthy family boundary setting",
    ],
  },
  {
    icon: Compass,
    title: "Adolescent & Youth Concerns",
    subtitle: "Academic Pressure & Behavioural Shifts",
    description:
      "Sensitive, age-appropriate psychological support for teenagers and young adults navigating exam pressure, social withdrawal, screen overuse, or emotional dysregulation.",
    points: [
      "Academic stress & attention difficulties",
      "Screen, gaming & social media overuse",
      "Adolescent mood & peer challenges",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Early-Stage Substance & Habit Care",
    subtitle: "Outpatient De-Addiction Screening",
    description:
      "Discreet early intervention for individuals facing escalating alcohol intake, prescription misuse, cannabis use, or behavioural addictions while continuing work or studies.",
    points: [
      "Alcohol & substance dependency screening",
      "Gambling & behavioural impulse control",
      "Structured craving & trigger management",
    ],
  },
  {
    icon: Sparkles,
    title: "Dual Diagnosis & Recovery Continuity",
    subtitle: "Co-Occurring Care & Follow-Ups",
    description:
      "Integrated outpatient care uniting neuropsychiatry and clinical psychology for co-occurring mental health and substance conditions, plus structured post-rehabilitation reviews.",
    points: [
      "Co-occurring psychiatric & addiction care",
      "Supervised medication review & tapering",
      "Post-discharge relapse prevention check-ins",
    ],
  },
];

const clinicalModalities = [
  {
    icon: Stethoscope,
    title: "Neuropsychiatric Evaluation & Pharmacotherapy",
    lead: "Consultant Neuropsychiatrists (MD)",
    description:
      "Comprehensive diagnostic interviews to clarify underlying neuropsychiatric conditions. Medication is prescribed strictly when clinically indicated, with careful dosage titration and safety monitoring.",
  },
  {
    icon: FileCheck2,
    title: "RCI Clinical Psychological Assessments",
    lead: "RCI-Registered Clinical Psychologists",
    description:
      "Standardised psychometric testing covering personality profile, cognitive functioning, emotional distress, and dependency severity to establish an accurate, objective clinical baseline.",
  },
  {
    icon: MessageSquareHeart,
    title: "Individual Psychotherapy & CBT",
    lead: "Clinical Psychologists & Therapists",
    description:
      "One-on-one Cognitive Behavioural Therapy (CBT), Motivational Enhancement Therapy (MET), and trauma-informed counselling tailored to your pace, goals, and weekly schedule.",
  },
  {
    icon: Users,
    title: "Marital & Family Lounge Counselling",
    lead: "Psychologists & Family Counsellors",
    description:
      "Guided sessions inside our private Family Lounge designed to improve interpersonal communication, educate family members, and align home support around recovery.",
  },
  {
    icon: CalendarCheck,
    title: "Outpatient Recovery & Relapse Prevention",
    lead: "Multidisciplinary OPD Team",
    description:
      "Flexible scheduled appointments for working professionals, students, and post-rehabilitation patients who benefit from steady clinical accountability without inpatient admission.",
  },
  {
    icon: HeartHandshake,
    title: "General Medical & Physical Screening",
    lead: "General Physician (MBBS)",
    description:
      "Essential physical health assessments, vital-signs monitoring, and evaluation of medical comorbidities alongside psychiatric or de-addiction consultations.",
  },
];

const opdJourneySteps = [
  {
    step: "01",
    title: "Discreet Booking & Reception",
    description:
      "Schedule your consultation by phone or WhatsApp, or visit Tuesday–Sunday (11:00 AM – 8:00 PM). Our dedicated Reception & OPD entrance ensures calm, private check-in.",
  },
  {
    step: "02",
    title: "Unhurried Clinical Evaluation",
    description:
      "Meet our Consultant Neuropsychiatrist, RCI-Registered Clinical Psychologist, or General Physician in a sound-private cabin for an unhurried assessment in English, Hindi, or Bengali.",
  },
  {
    step: "03",
    title: "Personalised Care Roadmap",
    description:
      "Receive a clear outpatient treatment plan combining evidence-based psychotherapy, psychometric testing where required, family guidance, and medication only when clinically necessary.",
  },
  {
    step: "04",
    title: "Ongoing Follow-Ups & Continuity",
    description:
      "Track steady progress through scheduled reviews—and if intensive medical detoxification or 24/7 supervision is ever advisable, transition seamlessly into Daycare or Residential Care.",
  },
];

const opdSpaces = [
  {
    title: "Reception & OPD Entrance",
    tag: "Welcome Desk",
    image: opdReceptionImg,
    alt: "ASCEND Reception and OPD entrance in Salt Lake, Kolkata",
    description:
      "A clearly marked outpatient reception counter offering discreet, respectful registration in a calm setting.",
  },
  {
    title: "Out-Patient Waiting Area",
    tag: "Waiting Lounge",
    image: opdWaitingImg,
    alt: "ASCEND Out-Patient Department waiting area and consultation rooms",
    description:
      "Well-lit, peaceful outpatient seating positioned right beside private consultation cabins for comfortable wait times.",
  },
  {
    title: "Consultation Cabins",
    tag: "Psychiatrist & Physician Desk",
    image: consultationDeskImg,
    alt: "Doctor consultation desk and chairs at ASCEND OPD Kolkata",
    description:
      "Private medical consultation rooms designed for focused diagnostic interviews, prescription reviews, and care planning.",
  },
  {
    title: "Individual Counselling Room",
    tag: "1-on-1 Psychotherapy",
    image: individualCounsellingImg,
    alt: "Private individual counselling room at ASCEND Kolkata",
    description:
      "A tranquil one-on-one therapy space built specifically for confidential psychotherapy and psychological assessments.",
  },
  {
    title: "Family Lounge",
    tag: "Family & Marital Sessions",
    image: familyLoungeImg,
    alt: "Family lounge for counselling sessions at ASCEND Kolkata",
    description:
      "A warm, welcoming lounge dedicated to marital counselling, caregiver education, and joint family sessions.",
  },
];

const opdFaqs = [
  {
    question: "What are the Psychological & Psychiatric OPD timings at ASCEND Kolkata?",
    answer: `Our Psychological & Psychiatric OPD in Sector 3, Salt Lake operates Tuesday through Sunday from 11:00 AM to 8:00 PM (closed on Mondays). Call or WhatsApp our OPD desk on ${OPD_PHONE_DISPLAY} to reserve a preferred slot.`,
  },
  {
    question: "Do I need a doctor referral to book an OPD appointment?",
    answer:
      "No prior referral is needed. You can book directly for yourself, your spouse, an adolescent, or a family member. Bringing past prescriptions, diagnostic reports, or discharge summaries helps our clinicians tailor your evaluation immediately.",
  },
  {
    question: "Will psychiatric medication always be prescribed during an OPD visit?",
    answer:
      "Not necessarily. Pharmacotherapy is advised only when clinically warranted after a thorough assessment by our Consultant Neuropsychiatrists. Many concerns—such as mild-to-moderate anxiety, occupational stress, marital conflict, or early behavioural habits—are treated primarily through CBT, counselling, and psychotherapy.",
  },
  {
    question: "Are my OPD visits, diagnosis, and records kept confidential?",
    answer:
      "Yes. ASCEND upholds strict medical confidentiality for every outpatient and family visitor to safeguard privacy and dignity. Private outpatient records are never shared with third parties or external registries without patient consent.",
  },
  {
    question: "Can family members attend or join an OPD consultation?",
    answer:
      "Yes. With the patient's consent—or when a family initially seeks guidance on supporting a loved one—our clinical psychologists conduct structured sessions inside our dedicated Family Lounge.",
  },
  {
    question: "How do I choose between OPD care and 24/7 Residential Rehabilitation?",
    answer:
      "OPD care suits individuals whose symptoms can be safely managed at home alongside work or education. Where severe physical withdrawal, repeated relapses, or high-risk home triggers exist, our clinicians transparently recommend 24/7 medically supervised Residential Rehabilitation.",
  },
];

const AssociateCard = ({ member }: { member: TeamAssociate }) => (
  <article className="bg-secondary/20 rounded-2xl border border-secondary/50 overflow-hidden shadow-sm hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
    <div className="w-full aspect-[235/268] bg-white overflow-hidden flex items-center justify-center">
      <img
        src={member.photo}
        alt={`${member.name} — ${member.role} at ASCEND Kolkata`}
        width="238"
        height="268"
        className={`w-full h-full object-contain block ${member.cropScaleClass ?? ""
          }`}
        loading="lazy"
        decoding="async"
      />
    </div>
    <div className="p-4 sm:p-5 flex flex-col flex-1">
      <span className="inline-block w-fit px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-semibold tracking-wide mb-2.5">
        {member.role}
      </span>
      <h3 className="font-display text-lg sm:text-xl text-foreground leading-snug mb-1">
        {member.name}
      </h3>
      <p className="text-xs font-medium text-foreground/80">
        {member.credentials}
      </p>
      {member.affiliation && (
        <p className="text-xs text-primary font-medium mt-0.5">
          {member.affiliation}
        </p>
      )}
      <p className="text-xs text-muted-foreground leading-relaxed mt-3 pt-3 border-t border-border/50 flex-1">
        {member.focus}
      </p>
    </div>
  </article>
);

const OPD = () => {
  const [teamFilter, setTeamFilter] = useState<TeamFilter>("all");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const otherServices = useMemo(
    () => services.filter((s) => s.id !== "opd"),
    []
  );

  const opdStructuredData = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalClinic",
          "@id": "https://ascendindia.org.in/services/opd#clinic",
          "name": "ASCEND Psychological & Psychiatric OPD – Kolkata",
          "description":
            "Outpatient psychiatric clinic and clinical psychology centre in Sector 3, Salt Lake, Kolkata offering neuropsychiatric evaluations, CBT, marital & family counselling, and de-addiction screening.",
          "url": "https://ascendindia.org.in/services/opd",
          "telephone": "+91-7980378158",
          "email": "help@ascendindia.org.in",
          "hasMap": OPD_GOOGLE_PROFILE_URL,
          "medicalSpecialty": ["Psychiatry", "Clinical Psychology", "Addiction Medicine"],
          "availableLanguage": ["English", "Hindi", "Bengali"],
          "address": {
            "@type": "PostalAddress",
            "streetAddress":
              "FF3, FF Block, Sector 3, Salt Lake (Bidhannagar), Near Water Tank No. 12",
            "addressLocality": "Kolkata",
            "addressRegion": "West Bengal",
            "postalCode": "700106",
            "addressCountry": "IN",
          },
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              "opens": "11:00",
              "closes": "20:00",
            },
          ],
          "parentOrganization": {
            "@id": "https://ascendindia.org.in/#organization",
          },
        },
        {
          "@type": "FAQPage",
          "mainEntity": opdFaqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer,
            },
          })),
        },
      ],
    }),
    []
  );

  return (
    <PageLayout
      floatingPhoneNumber={OPD_PHONE_E164}
      floatingWhatsappMessage="Hello, I would like to book an OPD consultation at ASCEND Kolkata."
      googleProfileUrl={OPD_GOOGLE_PROFILE_URL}
      seoProps={{
        title: "Psychological & Psychiatric OPD in Kolkata | ASCEND Rehab",
        description:
          "Consult experienced MD neuropsychiatrists and RCI-registered clinical psychologists at ASCEND's Psychological & Psychiatric OPD in Salt Lake, Kolkata. Open Tue–Sun, 11 AM–8 PM. Call +91 79803 78158.",
        keywords:
          "psychological and psychiatric opd, psychiatrist in kolkata, psychiatrist in salt lake kolkata, clinical psychologist kolkata, stress management and anxiety clinic in kolkata, counselling centre kolkata, de-addiction opd kolkata",
        canonical: "https://ascendindia.org.in/services/opd",
        ogImage: opdWaitingImg,
        ogImageAlt: "Psychological & Psychiatric OPD – ASCEND Kolkata",
        ogImageWidth: 1200,
        ogImageHeight: 813,
        ogType: "website",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(opdStructuredData) }}
      />

      {/* 1. Editorial Full-Width Hero Section */}
      <section className="relative min-h-[60vh] sm:min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={opdReceptionImg}
            alt="ASCEND Psychological and Psychiatric OPD Reception in Salt Lake, Kolkata"
            width="1600"
            height="1067"
            className="w-full h-full object-cover"
            // @ts-expect-error: fetchpriority is not in React 18 types yet
            fetchpriority="high"
            loading="eager"
            decoding="sync"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-12 sm:pb-20">
          <div className="w-full animate-in fade-in slide-in-from-bottom-6 duration-700 motion-reduce:animate-none">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-primary-foreground/85 mb-4 sm:mb-5"
            >
              <Link to="/" className="hover:text-primary-foreground transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-70" />
              <Link to="/services" className="hover:text-primary-foreground transition-colors">
                Services
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-70" />
              <span className="text-primary-foreground font-medium">
                Psychological &amp; Psychiatric OPD
              </span>
            </nav>

            {/* Hours Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-primary-foreground/15 backdrop-blur-md border border-primary-foreground/25 text-primary-foreground text-xs sm:text-sm font-medium mb-4 sm:mb-5 max-w-full">
              <Clock className="w-4 h-4 text-teal-300 flex-shrink-0" />
              <span>OPD Hours: Tue – Sun, 11:00 AM – 8:00 PM (Monday Closed)</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-4 sm:mb-5">
              Psychological &amp; Psychiatric OPD
              <span className="block text-teal-200 mt-1">
                Specialist Outpatient Mind Care in Kolkata
              </span>
            </h1>

            <p className="w-full font-['Times_New_Roman',Times,serif] text-primary-foreground/95 text-base sm:text-lg md:text-xl leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] mb-7 sm:mb-8">
              Confidential, evidence-based psychiatric consultations delivered by a team of experienced psychiatrists; Alongside comprehensive psychological assessments, structured psychotherapy with individual or family counselling performed by RCI-registered clinical psychologists, including specialized person-centred counselling for addiction, alcoholism, lifestyle &amp; behavioral disorders in Salt Lake, Kolkata. Our integrated approach to mental healthcare helps individuals and families achieve lasting mental clarity and emotional well-being without disrupting their work, studies, or everyday lives.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 mb-7 sm:mb-8">
              <a
                href={OPD_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 sm:px-7 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 hover:shadow-glow hover:scale-[1.03] whitespace-nowrap"
              >
                Book OPD Consultation
                <ArrowRight className="w-4 h-4 flex-shrink-0" />
              </a>

              <a
                href={`tel:${OPD_PHONE_E164}`}
                className="inline-flex items-center justify-center gap-2 bg-primary-foreground/15 backdrop-blur-md border border-primary-foreground/35 text-primary-foreground px-6 sm:px-7 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-primary-foreground/25 whitespace-nowrap"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                Call {OPD_PHONE_DISPLAY}
              </a>
            </div>

            {/* Trust Micro-Badges */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-primary-foreground/85">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-teal-300 flex-shrink-0" />
                Licensed by Govt. of West Bengal
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-teal-300 flex-shrink-0" />
                100% Confidential Records
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Languages className="w-4 h-4 text-teal-300 flex-shrink-0" />
                English • Hindi • Bengali
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Clinic Snapshot Strip */}
      <section
        aria-label="OPD Clinic Overview"
        className="bg-secondary/50 border-b border-border/60 py-7 sm:py-10"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-card p-4 sm:p-5 rounded-2xl border border-border/60 shadow-soft flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                  Consultation Hours
                </p>
                <p className="text-sm font-semibold text-foreground mt-0.5">
                  Tue – Sun: 11 AM – 8 PM
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Closed on Mondays
                </p>
              </div>
            </div>

            <div className="bg-card p-4 sm:p-5 rounded-2xl border border-border/60 shadow-soft flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Stethoscope className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                  Multidisciplinary Panel
                </p>
                <p className="text-sm font-semibold text-foreground mt-0.5">
                  4 Doctors &amp; 5 Psychologists
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  MD Psychiatrists &amp; RCI Psychologists
                </p>
              </div>
            </div>

            <div className="bg-card p-4 sm:p-5 rounded-2xl border border-border/60 shadow-soft flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                  Salt Lake Clinic
                </p>
                <p className="text-sm font-semibold text-foreground mt-0.5">
                  FF3, Sector 3, Salt Lake
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Near Water Tank No. 12, Kolkata
                </p>
              </div>
            </div>

            <div className="bg-card p-4 sm:p-5 rounded-2xl border border-border/60 shadow-soft flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                  OPD Appointment Desk
                </p>
                <a
                  href={`tel:${OPD_PHONE_E164}`}
                  className="text-sm font-semibold text-primary hover:underline mt-0.5 inline-block whitespace-nowrap"
                >
                  {OPD_PHONE_DISPLAY}
                </a>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Confidential records, zero stigma
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Conditions & Concerns We Treat */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <span className="text-primary text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
              Conditions &amp; Concerns We Treat
            </span>
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl text-foreground mt-2 mb-4">
              Comprehensive Outpatient <span className="gradient-text">Mind Care</span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed">
              Every mental health, stress, or substance-related concern deserves timely,
              scientific care in Kolkata—without requiring hospitalisation or pausing
              your daily responsibilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            {conditionsTreated.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-card rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-border/60 shadow-soft hover:shadow-elevated transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-start gap-3.5 mb-4">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl sm:text-2xl text-foreground leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs text-primary font-medium mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
                    {item.description}
                  </p>
                  <ul className="space-y-2 pt-4 border-t border-border/50">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs sm:text-sm text-foreground/85"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OPD Clinical Modalities */}
      <section className="py-12 sm:py-16 lg:py-20 bg-secondary/35 border-y border-border/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <span className="text-primary text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
                Clinical Services in OPD
              </span>
              <h2 className="font-display text-2xl sm:text-4xl text-foreground mt-2 mb-4">
                Evidence-Based Psychiatric &amp; Psychological Modalities
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                Every patient presents a distinct history. Our Salt Lake OPD unites
                medical neuropsychiatry, RCI-certified clinical psychology, and
                supportive family counselling under one roof.
              </p>
              <div className="p-5 rounded-2xl bg-card border border-primary/15 shadow-soft">
                <p className="text-xs uppercase tracking-wider font-semibold text-primary mb-1.5">
                  Our Clinical Standard
                </p>
                <p className="text-sm text-foreground/85 leading-relaxed">
                  In-depth quality counselling, scientific therapies, and ethical
                  prescribing—always prioritising patient dignity and measurable
                  wellbeing.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {clinicalModalities.map((mod) => {
                const Icon = mod.icon;
                return (
                  <div
                    key={mod.title}
                    className="bg-card rounded-2xl p-5 sm:p-6 border border-border/60 shadow-soft hover:border-primary/30 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display text-xl text-foreground mb-1">
                      {mod.title}
                    </h3>
                    <p className="text-xs font-semibold text-primary mb-3">
                      {mod.lead}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Step-by-Step OPD Visit Journey */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
            <span className="text-primary text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
              Step-by-Step Consultation Process
            </span>
            <h2 className="font-display text-2xl sm:text-4xl text-foreground mt-2 mb-4">
              Your OPD Visit, Explained Simply
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Visiting a psychiatric or psychological clinic for the first time can feel
              daunting. Here is exactly how your outpatient appointment unfolds.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {opdJourneySteps.map((item) => (
              <div
                key={item.step}
                className="relative bg-card rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-border/60 shadow-soft flex flex-col"
              >
                <span className="font-display text-4xl sm:text-5xl text-primary/25 font-semibold leading-none mb-3 sm:mb-4">
                  {item.step}
                </span>
                <h3 className="font-display text-xl text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Clinical Associates — Full Doctors & Psychologists Showcase */}
      <section
        id="clinical-associates"
        className="py-12 sm:py-16 lg:py-20 bg-secondary/30 border-y border-border/40"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-primary text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
                Our Team • Clinical Associates
              </span>
              <h2 className="font-display text-2xl sm:text-4xl md:text-5xl text-foreground mt-2 mb-3">
                Distinguished Doctors &amp; Psychologists
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                We are associated with a diverse team of clinical professionals who
                place the highest priority on patient wellbeing—blending distinguished
                neuropsychiatric experience with dedicated clinical psychology to manage
                every case effectively.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              className="flex flex-wrap justify-center sm:justify-start gap-1.5 sm:gap-2 bg-card p-1.5 rounded-2xl sm:rounded-full border border-border/70 shadow-soft w-full sm:w-fit"
              role="tablist"
              aria-label="Filter clinical associates"
            >
              {[
                {
                  id: "all" as const,
                  label: `All Associates (${doctors.length + psychologists.length})`,
                },
                { id: "doctors" as const, label: `Doctors (${doctors.length})` },
                {
                  id: "psychologists" as const,
                  label: `Psychologists (${psychologists.length})`,
                },
              ].map((tab) => {
                const active = teamFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTeamFilter(tab.id)}
                    className={`flex-1 sm:flex-none px-3.5 sm:px-4 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-foreground/75 hover:text-foreground hover:bg-secondary/60"
                      }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-10">
            {(teamFilter === "all" || teamFilter === "doctors") && (
              <div>
                {teamFilter === "all" && (
                  <h3 className="font-display text-xl sm:text-2xl text-foreground mb-5 pb-2 border-b border-border/60">
                    Doctors &amp; Consultant Neuropsychiatrists
                  </h3>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                  {doctors.map((member) => (
                    <AssociateCard key={member.name} member={member} />
                  ))}
                </div>
              </div>
            )}

            {(teamFilter === "all" || teamFilter === "psychologists") && (
              <div>
                {teamFilter === "all" && (
                  <h3 className="font-display text-xl sm:text-2xl text-foreground mb-5 pb-2 border-b border-border/60">
                    RCI-Registered Clinical Psychologists
                  </h3>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6">
                  {psychologists.map((member, idx) => (
                    <div
                      key={member.name}
                      className={`lg:col-span-2 ${idx === 3 ? "lg:col-start-2" : ""
                        } ${idx === 4
                          ? "sm:col-span-2 sm:max-w-sm sm:mx-auto sm:w-full lg:max-w-none"
                          : ""
                        }`}
                    >
                      <AssociateCard member={member} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. Spaces Built for Care */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
            <span className="text-primary text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
              Our Facilities • Out-Patient Wing
            </span>
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl text-foreground mt-2 mb-4">
              Dedicated Spaces Built for Calm &amp; Privacy
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              From our OPD reception and sunlit waiting area to private consultation
              cabins and our Family Lounge, every space at Sector 3, Salt Lake is
              arranged for dignified outpatient care.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6">
            {opdSpaces.map((space, idx) => (
              <div
                key={space.title}
                className={`group rounded-2xl sm:rounded-3xl overflow-hidden bg-card border border-border/60 shadow-soft hover:shadow-elevated transition-all duration-300 flex flex-col ${idx < 2 ? "lg:col-span-3" : "lg:col-span-2"
                  } ${idx === 4 ? "sm:col-span-2 lg:col-span-2" : ""}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.alt}
                    width="900"
                    height="562"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-foreground text-xs font-semibold shadow-sm">
                    {space.tag}
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-xl sm:text-2xl text-foreground mb-2">
                    {space.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {space.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Dedicated Counselling Callout */}
          <div className="mt-8 rounded-2xl sm:rounded-3xl bg-foreground text-background p-6 sm:p-8 md:p-10 border-l-4 border-brand-orange shadow-elevated flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-display text-xl sm:text-2xl text-background mb-2">
                Dedicated Sections for In-House &amp; Outpatient Counselling
              </p>
              <p className="text-background/80 text-sm sm:text-base leading-relaxed">
                We are built to assist as many people as we can towards a{" "}
                <span className="text-orange-300 font-medium">
                  graceful recovery and a better future
                </span>
                —whether through scheduled OPD visits or comprehensive residential care.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-background/10 hover:bg-background/20 text-background text-sm font-medium border border-background/20 transition-colors flex-shrink-0 w-full md:w-auto"
            >
              View Full Campus Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Choosing OPD vs Residential Rehabilitation */}
      <section className="py-12 sm:py-16 lg:py-20 bg-secondary/30 border-y border-border/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="text-primary text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
              Care Guidance
            </span>
            <h2 className="font-display text-2xl sm:text-4xl text-foreground mt-2 mb-3">
              Outpatient OPD vs. 24/7 Residential Rehabilitation
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Unsure which level of support fits your situation? Here is how our
              clinicians help families decide safely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            <div className="bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 border-2 border-primary/30 shadow-soft flex flex-col">
              <span className="inline-block w-fit px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
                Outpatient Care (Tue – Sun, 11 AM – 8 PM)
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-foreground mb-4">
                Choose Psychological &amp; Psychiatric OPD
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground mb-6 flex-1">
                {[
                  "Managing anxiety, depression, panic, burnout, or insomnia while continuing work or studies",
                  "Seeking marital counselling, family guidance, or adolescent behavioural support",
                  "Early-stage substance habit where inpatient medical detoxification is not required",
                  "Scheduled psychiatric medication reviews or post-rehabilitation follow-ups",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground/90">{pt}</span>
                  </li>
                ))}
              </ul>
              <a
                href={OPD_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-full text-sm font-semibold hover:shadow-glow transition-all w-full sm:w-fit"
              >
                Book OPD Visit
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-border/70 shadow-soft flex flex-col">
              <span className="inline-block w-fit px-3 py-1 rounded-full bg-secondary text-foreground text-xs font-semibold mb-4">
                Inpatient Care (Open 24/7 Every Day)
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-foreground mb-4">
                Choose In-House Rehabilitation
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground mb-6 flex-1">
                {[
                  "Moderate-to-severe alcohol or drug dependence requiring supervised medical detoxification",
                  "Repeated relapses at home despite outpatient sessions or personal willpower",
                  "High-risk withdrawal symptoms or unsafe environmental triggers at home",
                  "Need for structured 30–180 day daily routine, 12-Step care, and 24/7 supervision (WFH/study laptops supported)",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground/90">{pt}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/services/rehabilitation"
                className="inline-flex items-center justify-center gap-2 bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground px-6 py-3.5 rounded-full text-sm font-semibold transition-all w-full sm:w-fit"
              >
                Explore In-House Rehabilitation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. OPD FAQs */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-primary text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
              Common Questions
            </span>
            <h2 className="font-display text-2xl sm:text-4xl text-foreground mt-2">
              Psychological &amp; Psychiatric OPD FAQs
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {opdFaqs.map((faq, idx) => (
              <AccordionItem
                key={faq.question}
                value={`opd-faq-${idx}`}
                className="bg-card rounded-2xl border border-border/60 shadow-soft px-4 sm:px-7 overflow-hidden"
              >
                <AccordionTrigger className="py-4 sm:py-5 text-left font-display text-lg sm:text-xl text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm sm:text-base leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <p className="text-center text-sm text-muted-foreground mt-8">
            Want a deeper walkthrough of what to expect during your first visit?{" "}
            <Link
              to="/articles/psychological-psychiatric-opd-kolkata-salt-lake-guide"
              className="text-primary font-medium hover:underline"
            >
              Read our Complete Psychological &amp; Psychiatric OPD Guide →
            </Link>
          </p>
        </div>
      </section>

      {/* 10. Book / Visit OPD CTA + Other Services */}
      <section className="pb-16 sm:pb-24 pt-2 sm:pt-4 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
          {/* Primary OPD Visit Card */}
          <div className="bg-primary rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-12 text-primary-foreground shadow-glow">
            <div className="grid lg:grid-cols-12 gap-7 sm:gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="inline-block px-3.5 py-1 rounded-full bg-primary-foreground/15 text-primary-foreground text-xs font-semibold uppercase tracking-wider mb-4">
                  Salt Lake Sector 3, Kolkata
                </span>
                <h2 className="font-display text-2xl sm:text-4xl mb-4">
                  Schedule Your Confidential OPD Visit Today
                </h2>
                <p className="text-primary-foreground/85 text-sm sm:text-base leading-relaxed mb-6">
                  FF3, FF Block, Sector 3, Salt Lake (Bidhannagar), Near Water Tank
                  No. 12, Kolkata – 700 106. Book ahead or walk in during OPD hours for
                  consultations in English, Hindi, or Bengali.
                </p>

                <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-xs sm:text-sm text-primary-foreground/90">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 flex-shrink-0" />
                    OPD: Tue – Sun, 11:00 AM – 8:00 PM (Mon Closed)
                  </span>
                  <a
                    href={OPD_GOOGLE_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-white"
                  >
                    Google Profile &amp; Directions
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <a
                  href={OPD_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-6 sm:px-7 py-4 bg-primary-foreground text-primary rounded-full font-bold hover:scale-[1.02] transition-all shadow-elevated whitespace-nowrap"
                >
                  Book OPD Consultation
                  <ArrowRight className="w-4 h-4 flex-shrink-0" />
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={`tel:${OPD_PHONE_E164}`}
                    className="flex items-center justify-center gap-2 px-4 py-3.5 border border-primary-foreground/35 rounded-full text-sm font-semibold hover:bg-primary-foreground/10 transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    {OPD_PHONE_DISPLAY}
                  </a>
                  <a
                    href={OPD_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-3.5 border border-primary-foreground/35 rounded-full text-sm font-semibold hover:bg-primary-foreground/10 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 flex-shrink-0" />
                    WhatsApp OPD
                  </a>
                </div>

                <Link
                  to="/contact"
                  className="text-center text-xs sm:text-sm text-primary-foreground/90 underline underline-offset-4 hover:text-white pt-1"
                >
                  Or specify an exact date &amp; time on our Contact page →
                </Link>
              </div>
            </div>
          </div>

          {/* Explore Other ASCEND Programmes */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <h2 className="font-display text-2xl sm:text-3xl text-foreground">
                Explore Other Care Programmes
              </h2>
              <Link
                to="/services"
                className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
              >
                All Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {otherServices.map((svc) => {
                const Icon = svc.icon;
                return (
                  <Link
                    key={svc.id}
                    to={`/services/${svc.id}`}
                    className="group bg-secondary/35 hover:bg-secondary/60 border border-border/60 rounded-2xl p-5 transition-all flex flex-col"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display text-lg text-foreground mb-1">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 flex-1">
                      {svc.subtitle}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-3">
                      Learn More
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default OPD;
