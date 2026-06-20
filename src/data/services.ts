import {
  Brain,
  Home,
  Building,
  Sun,
  Users,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import serviceOpd from "@/assets/Service/service-psychological-opd1.jpg";
import serviceRehabilitation from "@/assets/Service/service-rehabilitation.jpeg";
import serviceOutpatient from "@/assets/Service/service-outpatient-opd.jpg";
import serviceDaycare from "@/assets/Service/service-daycare.jpeg";
import serviceFamily from "@/assets/Service/service-family-support.jpg";
import serviceEducation from "@/assets/Service/service-education.jpg";

export interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string;
}

export const services: Service[] = [
  {
    id: "opd",
    icon: Brain,
    title: "Psychological & Psychiatric OPD",
    subtitle: "Expert Mental Health Consultations",
    description:
      "As a leading stress management and anxiety clinic in Kolkata, our outpatient department provides comprehensive psychiatric evaluations and psychological assessments conducted by experienced professionals. We offer evidence-based treatments for depression, anxiety, and addiction-related issues.",
    features: [
      "Initial psychiatric evaluation",
      "Psychological testing and assessment",
      "Medication management",
      "Individual therapy sessions",
      "Follow-up consultations",
    ],
    image: serviceOpd,
  },
  {
    id: "rehabilitation",
    icon: Home,
    title: "Premium In-House Rehabilitation",
    subtitle: "Residential Recovery Programme",
    description:
      "Recognised as the best rehabilitation centre in West Bengal, our flagship residential programme offers a structured, supportive environment for comprehensive recovery. Patients benefit from 24/7 professional care and a community of individuals on similar journeys.",
    features: [
      "24/7 medical supervision",
      "Individual and group therapy",
      "12-Step programme integration",
      "Holistic wellness activities",
      "Family involvement programmes",
    ],
    image: serviceRehabilitation,
  },
  {
    id: "outpatient",
    icon: Building,
    title: "Outpatient Department (OPD)",
    subtitle: "Flexible Treatment Plans",
    description:
      "For those who need treatment while maintaining their daily responsibilities, our OPD offers flexible scheduling and comprehensive care. This programme is ideal for individuals in early stages of recovery or those transitioning from residential treatment.",
    features: [
      "Flexible appointment scheduling",
      "Intensive outpatient programmes",
      "Regular therapy sessions",
      "Progress monitoring",
      "Community support groups",
    ],
    image: serviceOutpatient,
  },
  {
    id: "daycare",
    icon: Sun,
    title: "Post-Rehabilitation Daycare",
    subtitle: "Continued Support for Lasting Recovery",
    description:
      "Our daycare programme provides structured support during the crucial transition period after primary treatment. Patients engage in therapeutic activities, counselling sessions, and skill-building exercises while returning home each evening.",
    features: [
      "Daily therapeutic activities",
      "Relapse prevention training",
      "Life skills development",
      "Peer support groups",
      "Gradual reintegration support",
    ],
    image: serviceDaycare,
  },
  {
    id: "family",
    icon: Users,
    title: "Family Support & Counselling",
    subtitle: "Healing the Whole Family",
    description:
      "Addiction affects the entire family. Our family counselling programme helps loved ones understand addiction, develop healthy boundaries, improve communication, and build a supportive environment that promotes lasting recovery.",
    features: [
      "Family therapy sessions",
      "Education about addiction",
      "Communication skills training",
      "Boundary setting guidance",
      "Support group referrals",
    ],
    image: serviceFamily,
  },
  {
    id: "education",
    icon: GraduationCap,
    title: "Informal Education for Children",
    subtitle: "Social Awareness Development",
    description:
      "We believe in prevention through education. Our informal education programmes help children and young adults understand the risks of substance abuse and develop healthy coping mechanisms and decision-making skills.",
    features: [
      "Age-appropriate education",
      "Interactive workshops",
      "Peer mentoring programmes",
      "Social skills development",
      "Community outreach",
    ],
    image: serviceEducation,
  },
];
