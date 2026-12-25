import drSuparna from "@/assets/Rehabilitation/Dr. Suparna Roy Chatterjee2.jpeg";
import drArunangshu from "@/assets/Rehabilitation/Dr. Arunangshu Poddar2.jpeg";
import drShiladitya from "@/assets/Rehabilitation/Dr. Shiladitya Mukherjee2.jpeg";
import drNKMondal from "@/assets/Rehabilitation/Dr. N. K. Mondal2.jpeg";

import msPallavi from "@/assets/Rehabilitation/Ms. Pallavi Majumder2.jpeg";
import msSucheta from "@/assets/Rehabilitation/Ms. Sucheta Chowdhury2.jpeg";
import msBipasha from "@/assets/Rehabilitation/Ms. Bipasa Mondal2.jpeg";
import msChandrani from "@/assets/Rehabilitation/Ms. Chandrani Sadhukhan.jpeg";
import msRajosri from "@/assets/Rehabilitation/Ms. Rajosri Dhar.jpeg";

import parvez from "@/assets/Parvez Ahemd1.jpeg";
import pushpal from "@/assets/Pushpal Biswas2.jpeg";
import subha from "@/assets/Subha Ghosh3.jpeg";

export interface TeamAssociate {
  name: string;
  role: string;
  credentials: string;
  affiliation?: string;
  focus: string;
  photo: string;
  cropScaleClass?: string;
}

export const doctors: TeamAssociate[] = [
  {
    name: "Dr. Suparna Roy Chatterjee",
    role: "Consultant Neuropsychiatrist",
    credentials: "MBBS, MD (Psychiatry, Cal)",
    affiliation: "Gold Medalist",
    focus:
      "Diagnostic neuropsychiatric evaluations, depressive and anxiety disorders, dual-diagnosis management, and evidence-based pharmacotherapy.",
    photo: drSuparna,
  },
  {
    name: "Dr. Arunangshu Poddar",
    role: "Consultant Neuropsychiatrist",
    credentials: "MBBS, MD (Psychiatry)",
    affiliation: "IPGMER & SSKM Hospital",
    focus:
      "De-addiction psychiatry, acute crisis stabilisation, stress and sleep-disorder care, and structured relapse prevention.",
    photo: drArunangshu,
  },
  {
    name: "Dr. Shiladitya Mukherjee",
    role: "Consultant Neuropsychiatrist",
    credentials: "MBBS, MD (Psychiatry)",
    affiliation: "Ruby, KPC Medical College",
    focus:
      "Adult and adolescent neuropsychiatry, behavioural addictions, and personalised outpatient medication management.",
    photo: drShiladitya,
  },
  {
    name: "Dr. N. K. Mondal",
    role: "General Physician",
    credentials: "MBBS",
    focus:
      "Comprehensive physical health screening, vital-signs assessment, and medical comorbidity management alongside mental health care.",
    photo: drNKMondal,
  },
];

export const psychologists: TeamAssociate[] = [
  {
    name: "Ms. Pallavi Majumder",
    role: "RCI Regd. Clinical Psychologist",
    credentials: "PGDDRM, M.Phil in Clinical Psychology",
    affiliation: "Assistant Professor, University of Calcutta",
    focus:
      "Psychodiagnostic assessments, cognitive behavioural therapy (CBT), and complex emotional and behavioural interventions.",
    photo: msPallavi,
  },
  {
    name: "Ms. Sucheta Chowdhury",
    role: "RCI Regd. Clinical Psychologist",
    credentials: "M.A. in Psychology, M.Phil in Clinical Psychology",
    focus:
      "Individual psychotherapy, stress and depression counselling, marital therapy, and structured family session facilitation.",
    photo: msSucheta,
  },
  {
    name: "Ms. Bipasha Mondal",
    role: "RCI Regd. Clinical Psychologist",
    credentials: "M.A. & M.Phil in Clinical Psychology",
    affiliation: "Command Hospital",
    focus:
      "Trauma-informed counselling, anxiety and panic management, and evidence-based emotional coping strategies.",
    photo: msBipasha,
  },
  {
    name: "Ms. Chandrani Sadhukhan",
    role: "RCI Regd. Clinical Psychologist",
    credentials: "UGC-NET Qualified (2022)",
    focus:
      "Adolescent counselling, emotional regulation therapy, interpersonal skill building, and psychometric evaluations.",
    photo: msChandrani,
    cropScaleClass: "scale-[1.09]",
  },
  {
    name: "Ms. Rajosri Dhar",
    role: "RCI Regd. Clinical Psychologist",
    credentials: "M.Sc. in Psychology, M.Phil in Clinical Psychology",
    affiliation: "PGIBMS",
    focus:
      "Clinical psychological testing, motivational enhancement therapy, and structured relapse-prevention counselling.",
    photo: msRajosri,
    cropScaleClass: "scale-[1.09]",
  },
];

export const peerMotivators: TeamAssociate[] = [
  {
    name: "Parvez Ahmed",
    role: "Peer Motivator",
    credentials: "35+ Years of Collective Experience",
    focus:
      "Lived-experience mentorship, 12-Step guidance, and daily recovery accountability.",
    photo: parvez,
  },
  {
    name: "Pushpal Biswas",
    role: "Peer Motivator",
    credentials: "23+ Years of Collective Experience",
    focus:
      "Holistic recovery coaching, motivation building, and peer community support.",
    photo: pushpal,
  },
  {
    name: "Subha Ghosh",
    role: "Peer Motivator",
    credentials: "17+ Years of Collective Experience",
    focus:
      "Anxiety navigation, emotional encouragement, and post-discharge transition mentoring.",
    photo: subha,
  },
];
