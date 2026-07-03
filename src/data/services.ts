import {
  Brain,
  Home,
  Building,
  Sun,
  Users,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import serviceOpd from "@/assets/Service/service-psychological-opd1.jpeg";
import serviceRehabilitation from "@/assets/Service/service-rehabilitation.jpeg";
import serviceDaycare from "@/assets/Service/service-daycare.jpeg";
import serviceFamily from "@/assets/Service/service-family-support.jpeg";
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
    id: "opd",
    icon: Brain,
    title: "Psychological & Psychiatric OPD",
    subtitle: "Comprehensive Outpatient Care",
    description:
      "As a leading stress management and anxiety clinic in Kolkata, our outpatient department (OPD) provides comprehensive psychiatric evaluations and treatment plan. For those who need care while maintaining their daily responsibilities, we offer evidence-based treatments for Overtress, depression, Marital disharmony, Adolescence complication, anxiety, and addiction-related issues. We have a set of psychiatrist, psychologists, and therapists, who help you the provide appropriate madication counseling therapy and psychological evolution.",
    features: [
      "Any mental health issues, We have the solutions for you",
      "Psychiatric evaluation & assessment",
      "Comprehensive Mental Health Care",
      "Flexible therapy scheduling",
      "Intensive outpatient programmes",
      "Community support & progress monitoring",
    ],
    image: serviceOpd,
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
