import { m } from "framer-motion";
import { PageLayout } from "@/components/layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { ArrowRight, HelpCircle } from "lucide-react";
import { useEffect } from "react";

type FAQCategory = {
  category: string;
  items: { question: string; answer: string; }[];
};

const faqCategories: FAQCategory[] = [
  {
    category: "General Information",
    items: [
      { question: "What is a rehabilitation center?", answer: "A rehabilitation center provides treatment and support for individuals towards recovery from substance abuse, mental health issues or behavioral disorders." },
      { question: "Who can join our rehab program?", answer: "Anyone suffering from drug, alcohol or any other addiction which is disrupting his/her normal life, can apply for admission. Admission is subject to medical evaluation." },
      { question: "Where are we located?", answer: "FF3, FF Block, Sector 3, Salt Lake (Bidhannagar), Near Water Tank No. 12, Kolkata – 700106, West Bengal, India. We are located close to markets, hospitals & Nicco Park, 9.8 km from Kolkata Airport and 7.4 km from Sealdah Railway Station." },
      { question: "Is the rehab center licensed and recognized?", answer: "Yes, we are licensed by Government of West Bengal (Health Department) and we are also recognized by Government of India." },
      { question: "Can I continue studies or work from within the confines of the rehab?", answer: "Yes, all you need is a laptop of your own. We provide the rest." },
      { question: "Do I require family consent for admission?", answer: "You can get admitted on your own if you’re an adult." }
    ]
  },
  {
    category: "Admission Process",
    items: [
      { question: "How do I admit someone into the rehab?", answer: "Contact us via phone or visit our center. A preliminary assessment is conducted, followed by documentation and consent for admission." },
      { question: "Is voluntary admission necessary?", answer: "Yes, preferably. However, in extreme cases, a family or guardian’s consent may be considered if the patient is a legal minor or poses harm to self/others." },
      { question: "Do I need a doctor's referral?", answer: "No, but medical history and existing prescriptions help us tailor treatment effectively." },
      { question: "What documents are needed at the time of admission?", answer: "Valid ID & address proof, a recent passport sized photo and medical history." }
    ]
  },
  {
    category: "Programs & Treatment",
    items: [
      { question: "What kinds of addictions do we treat?", answer: "We treat alcohol, drugs (heroin, marijuana, cocaine, injections, prescription pills, cough syrup, dendrite, etc.) and lifestyle & behavioural disorders (gambling, screen addiction, sex addiction, etc)." },
      { question: "What is the duration of our rehab program?", answer: "Programs range from 30 days to 180 days, depending on the severity and progress of a patient." },
      { question: "What therapies are included?", answer: "Detox, individual counseling, group therapy, CBT, family therapy, yoga & meditation, and relapse prevention." },
      { question: "Do you offer medical detox?", answer: "Yes, under supervision of certified doctors and nurses, we provide safe detoxification protocols." },
      { question: "Is medication used during treatment?", answer: "Only when medically necessary and prescribed by licensed doctors." },
      { question: "Are programs tailored to individual needs?", answer: "The initial phase is common for all after which the treatment is tailored to the requirements of a patient." }
    ]
  },
  {
    category: "Facilities & Daily Life",
    items: [
      { question: "Do we apply the same procedure for every patient?", answer: "We have OPD, admission and post discharge daycare facilities. The procedure for an individual can be one or more of the three." },
      { question: "What kind of accommodation do you offer?", answer: "We provide dormitory, semi-private, and private rooms with basic to premium facilities." },
      { question: "Is it a lockdown facility?", answer: "No, it is a monitored environment with structured freedom. Patients cannot leave without discharge approval." },
      { question: "What is a typical day like in our rehab?", answer: "Structured activities include therapy sessions, timely, tasty & nutritious meals, exercises, yoga & meditation, reflection time, group meetings and leisure & recreation (sound system, TV, gym, carom, swimming pool, café, landscaped gardening)." },
      { question: "Is spiritual or religious support available?", answer: "Yes, we offer optional spiritual counseling and meditation sessions, regardless of faith." },
      { question: "Do we provide meals and dietary options?", answer: "Yes, we provide nutritious vegetarian and non-vegetarian meals with dietary adjustments for medical needs." },
      { question: "Can clients bring their phones or laptops?", answer: "Yes but cannot use those during the initial detoxification phase. We provide metal locker to every patient for safekeeping of such valuables." }
    ]
  },
  {
    category: "Family & Communication",
    items: [
      { question: "Can family members visit?", answer: "Yes, family visits can be scheduled through our office once the initial detoxification or stabilization phase is complete. Additionally, they can reach out to a patient through our official phones or directly on the patient’s phone." },
      { question: "Is family counseling available?", answer: "Absolutely. Addiction affects the entire family, and we involve them in the healing process. Group sessions are conducted regularly by us, both physically and virtually and thrice monthly, while individual sessions can be arranged on demand." },
      { question: "Can I call or video chat with the patient?", answer: "Yes as all the patients are allowed to keep their mobile phones and laptops but only during breaks within their schedules." }
    ]
  },
  {
    category: "Post-Treatment Support",
    items: [
      { question: "Do we offer aftercare services?", answer: "Yes, we have a daycare facility post discharge where we provide individual counselling, group sessions, relapse prevention programs and community reintegration support. We recommend all of our patients to avail this facility for at least 30–90 days depending on their condition as per evaluation done by the team comprising of doctors, psychologists, psychiatrists and peers." },
      { question: "What if someone relapses post discharge?", answer: "We try to help the individual get back on track through counselling and daycare but if that fails then we suggest re–admission." },
      { question: "Do you help with job or education reintegration?", answer: "We guide & support them but requirements such as these must be initiated by oneself or his/her family. We offer high speed Wi–Fi and gaps in schedule to accommodate such requirements." }
    ]
  },
  {
    category: "Cost & Insurance",
    items: [
      { question: "How much does the rehab program cost?", answer: "Cost may vary based on accommodation type, amenities availed (gym, swimming pool, etc), additional food specifications, special counselling (if required), medication (if required) & duration (length of stay). Contact us directly for detailed pricing." },
      { question: "Do you accept health insurance?", answer: "Some policies cover addiction treatment. We assist in paperwork, but coverage depends on the insurer." },
      { question: "Are there any hidden charges?", answer: "No, all costs are clearly outlined during the admission process." },
      { question: "Do you offer any financial assistance or EMI options?", answer: "Yes, we have limited sponsorships and flexible payment plans for those in genuine need." }
    ]
  },
  {
    category: "Legal & Confidentiality",
    items: [
      { question: "Is the treatment confidential?", answer: "Yes, we maintain strict confidentiality for all clients and do not share any information without consent." },
      { question: "Will this go on any government or police record?", answer: "No. Admission is entirely private unless there’s a legal or court-mandated requirement." },
      { question: "Do you admit individuals with criminal backgrounds?", answer: "Addiction and crime go hand in hand. In most cases, addicts are prone to petty criminal activities. We are equipped to deal with such cases." },
      { question: "Can you help with court-mandated rehab cases?", answer: "We have special & experienced lawyer(s) in our system in order to deal with cases such as these. We provide documented proof of treatment during the rehabilitation." }
    ]
  },
  {
    category: "Special Considerations",
    items: [
      { question: "Do you treat women and children?", answer: "Yes, we have separate facilities and staff for women, and also offer adolescent rehab programs." },
      { question: "What languages do your staff speak?", answer: "We provide support in English, Hindi & Bengali." },
      { question: "Do you allow LGBTQ+ clients?", answer: "Yes, we are an inclusive and non-discriminatory facility." },
      { question: "What about co-occurring disorders?", answer: "We specialize in dual diagnosis—treating both addiction and mental health conditions together." }
    ]
  },
  {
    category: "Miscellaneous",
    items: [
      { question: "Can I bring my own therapist or continue therapy online?", answer: "Yes, with coordination and approval from our in-house medical team." },
      { question: "How do I know if someone really needs rehab?", answer: "Signs include loss of control over substance use, withdrawal symptoms, damage or deterioration in biological, psychological & sociological well-being of an individual. If unsure, book an assessment." }
    ]
  }
];

const FAQ = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Build FAQPage JSON-LD Schema
  const allFaqItems = faqCategories.flatMap((cat) => cat.items);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": allFaqItems.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  };

  return (
    <PageLayout
      seoProps={{
        title: "Rehab & Nesha Mukti Kendra FAQs | ASCEND Kolkata",
        description:
          "Frequently asked questions about ASCEND, the best rehabilitation & de-addiction centre in Kolkata: Nesha Mukti Kendra admissions, detox, costs, and 24/7 care.",
        keywords:
          "best rehabilitation centre in kolkata, best rehab in kolkata, best de-addiction centre in kolkata, nesha mukti kendra in kolkata, rehab center in kolkata",
        canonical: "https://ascendindia.org.in/faq",
        ogImage: "https://ascendindia.org.in/hero-home.jpg",
        ogImageAlt: "Frequently Asked Questions – ASCEND Rehabilitation Centre Kolkata",
        ogImageWidth: 1920,
        ogImageHeight: 1080,
        ogType: "website",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Section */}
      <section className="bg-secondary/50 pt-40 md:pt-48 pb-12 sm:pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <HelpCircle className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-4 sm:mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg px-2">
              Find answers to common questions about our programmes, facilities,
              and the recovery process.
            </p>
          </m.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Accordion type="single" collapsible className="space-y-4 sm:space-y-6">
              {faqCategories.map((category, catIndex) => (
                <AccordionItem
                  key={catIndex}
                  value={`category-${catIndex}`}
                  className="bg-card rounded-xl sm:rounded-2xl border border-border/50 shadow-soft overflow-hidden"
                >
                  <AccordionTrigger className="px-5 sm:px-8 py-5 sm:py-6 text-left hover:no-underline hover:bg-secondary/30 transition-colors group">
                    <div className="flex items-center gap-4">
                      <h2 className="font-display text-xl sm:text-2xl text-foreground">
                        {category.category}
                      </h2>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-5 sm:px-8 pb-6 sm:pb-8">
                    <div className="space-y-6 sm:space-y-8 mt-2 sm:mt-4">
                      {category.items.map((faq, index) => (
                        <div key={index} className="pl-4 sm:pl-6 border-l-2 border-primary/20">
                          <h3 className="font-display text-lg sm:text-xl text-foreground mb-2 sm:mb-3">
                            {faq.question}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </m.div>

          {/* CTA */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12 sm:mt-16"
          >
            <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">
              Still have questions? We're here to help.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:shadow-glow hover:scale-105 w-full sm:w-auto max-w-xs mx-auto sm:max-w-none"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </m.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default FAQ;
