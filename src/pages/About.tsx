import { m, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { PageLayout } from "@/components/layout";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Shield, Users, Target } from "lucide-react";
import heroImage from "@/assets/hero-about.jpg";
import aboutPreview from "@/assets/about-preview.webp";
import parvezImg from "@/assets/Parvez Ahemd1.jpeg";
import pushpalImg from "@/assets/Pushpal Biswas2.jpeg";
import subhaImg from "@/assets/Subha Ghosh3.jpeg";

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description:
      "We approach every individual with empathy, understanding, and unconditional positive regard.",
  },
  {
    icon: Shield,
    title: "Confidentiality",
    description:
      "Your privacy and dignity are paramount. All interactions are strictly confidential.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "Recovery thrives in community. We foster supportive connections that last beyond treatment.",
  },
  {
    icon: Target,
    title: "Excellence",
    description:
      "We maintain the highest standards of clinical care and continuously improve our programmes.",
  },
];

const About = () => {
  useEffect(() =>{
    window.scrollTo(0,0);
  },[])
  const storyRef = useRef(null);
  const storyInView = useInView(storyRef, { once: true, margin: "-100px" });
  
  const valuesRef = useRef(null);
  const valuesInView = useInView(valuesRef, { once: true, margin: "-100px" });

  return (
    <PageLayout
      seoProps={{
        title: "About ASCEND – Best Rehabilitation Centre in Kolkata",
        description:
          "Learn about ASCEND, the licensed premium rehabilitation centre and best rehab in Kolkata for alcohol de-addiction, Nesha Mukti Kendra care, and psychiatric recovery.",
        keywords:
          "best rehabilitation centre in kolkata, best rehab in kolkata, premium rehabilitation centre in kolkata, premium rehab centre in kolkata, rehab center in kolkata",
        canonical: "https://ascendindia.org.in/about",
        ogImage: heroImage,
        ogImageAlt: "About ASCEND – Best Rehabilitation Centre in Kolkata",
        ogImageWidth: 1440,
        ogImageHeight: 810,
        ogType: "website",
      }}
    >
      {/* Hero Section */}
      <section className="relative min-h-[50vh] sm:min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="ASCEND Premium Rehabilitation Centre in Kolkata - Brand Story"
            width="1920"
            height="1080"
            className="w-full h-full object-cover"
            // @ts-expect-error: fetchpriority is not in React 18 types yet
            fetchpriority="high"
            loading="eager"
            decoding="async"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 sm:pt-40">
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary-foreground/80 text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-3 sm:mb-4 block">
              Brand Story
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-4 sm:mb-6">
              About ASCEND
            </h1>
            <p className="text-primary-foreground/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-2">
              As{" "}
              <Link to="/services/rehabilitation" className="underline underline-offset-4 hover:text-primary-foreground">
                the best rehabilitation centre in Kolkata
              </Link>
              , we redefine recovery with compassion, clinical expertise, and a commitment to your wellbeing.
            </p>
          </m.div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="section-padding bg-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-4">
              Meet Our Peer Motivators
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg px-2">
              The dedicated individuals leading our mission of compassionate care and recovery.
            </p>
          </m.div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                name: "Parvez Ahmed",
                role: "Peer Motivator",
                experience: "35+ Years Collective Experience",
                details: "Dedicated to helping individuals find their path to recovery through personalized support and guidance. His personal understanding of the journey brings immense value to our community.",
                image: parvezImg,
              },
              {
                name: "Pushpal Biswas",
                role: "Peer Motivator",
                experience: "23+ Years Collective Experience",
                details: "Passionate about creating a supportive and healing environment. He focuses on integrating holistic wellness with evidence-based practices to ensure lasting recovery.",
                image: pushpalImg,
              },
              {
                name: "Subha Ghosh",
                role: "Peer Motivator",
                experience: "17+ Years Collective Experience",
                details: "Committed to guiding others through their recovery journey. His compassionate approach helps individuals overcome anxiety and rebuild their lives with confidence.",
                image: subhaImg,
              }
            ].map((founder, index) => (
              <m.div
                key={founder.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-card rounded-2xl sm:rounded-3xl overflow-hidden shadow-soft flex flex-col group hover:shadow-elevated transition-shadow duration-300"
              >
                <div className="w-full bg-primary/10 flex items-center justify-center overflow-hidden">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    width="244"
                    height="244"
                    className="w-full h-auto block transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-6 sm:p-8 flex flex-col flex-grow">
                  <h3 className="font-display text-xl sm:text-2xl text-foreground mb-1">
                    {founder.name}
                  </h3>
                  <p className="text-primary font-medium text-sm sm:text-base mb-3">
                    {founder.role}
                  </p>
                  <p className="text-foreground/80 font-medium text-xs sm:text-sm mb-4 bg-secondary/30 inline-block px-3 py-1.5 rounded-full w-fit">
                    {founder.experience}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed mt-auto">
                    {founder.details}
                  </p>
                </div>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section ref={storyRef} className="section-padding bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
            <m.div
              initial={{ opacity: 0, x: -50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-elevated">
                <img
                  src={aboutPreview}
                  alt="Compassionate care at ASCEND"
                  width="1000"
                  height="666"
                  className="w-full h-auto object-cover aspect-[4/3]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </m.div>

            <m.div
              initial={{ opacity: 0, x: 50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-4 sm:mb-6">
                Understanding Addiction
              </h2>
              <div className="space-y-3 sm:space-y-4 text-muted-foreground leading-relaxed text-sm sm:text-base mb-6 sm:mb-8">
                <p>
                  <Link to="/services" className="text-primary font-medium hover:underline">
                    At ASCEND
                  </Link>
                  , we recognize that addiction extends far beyond
                  substance abuse. Behavioural and lifestyle disorders—including
                  screen addiction, gambling, food disorders, workaholism, and
                  relationship addiction—can be equally devastating to individuals
                  and families.
                </p>
                <p>
                  Our comprehensive approach addresses the root causes of addictive
                  behaviours, not just the symptoms. We believe that every person
                  deserves compassionate, non-judgmental care that respects their
                  unique journey and circumstances.
                </p>
                <p>
                  As a leading stress management and anxiety clinic in Kolkata, we 
                  integrate 12-Step philosophy with evidence-based psychiatric care 
                  and holistic wellness to help thousands find lasting recovery.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <a
                  href="https://drive.google.com/file/d/1QjeviTo6QmFMqBgE9gZYSbLfJhxaNrsD/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:shadow-glow hover:scale-105 active:scale-95 group w-full sm:w-auto text-center"
                >
                  Know More About Us
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <m.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 sm:mb-12"
            >
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-4 sm:mb-6">
                The 12-Step Programme
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg px-2">
                A globally proven framework for lasting recovery
              </p>
            </m.div>

            <m.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-soft"
            >
              <div className="space-y-4 sm:space-y-6 text-muted-foreground leading-relaxed text-sm sm:text-base">
                <p>
                  The 12-Step programme, originally developed for alcohol addiction,
                  has been adapted and proven effective for countless forms of
                  addictive behaviour.{" "}
                  <Link to="/" className="text-primary font-medium hover:underline">
                    At ASCEND
                  </Link>
                  , we integrate these timeless principles with modern therapeutic techniques.
                </p>
                <p>
                  Our approach is non-religious, focusing on personal growth,
                  accountability, and connection with a supportive community. We
                  respect each individual's spiritual beliefs while guiding them
                  through a process of self-discovery and healing.
                </p>
                <p>
                  Through individual therapy, group sessions, and structured daily
                  routines, patients learn to identify triggers, develop healthy
                  coping mechanisms, and build the foundation for a life free from
                  the chains of addiction.
                </p>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="section-padding bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-10 sm:mb-16"
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-4 sm:mb-6">
              Our Core Values
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg px-2">
              The principles that guide everything we do at ASCEND
            </p>
          </m.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {values.map((value, index) => (
              <m.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-3 sm:p-4"
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <value.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                </div>
                <h3 className="font-display text-base sm:text-xl text-foreground mb-1 sm:mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm">{value.description}</p>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-primary-foreground mb-4 sm:mb-6">
            Begin Your Journey to Recovery
          </h2>
          <p className="text-primary-foreground/80 text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
            Every journey begins with a single step. Let us walk alongside you
            on the path to healing and renewal.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:shadow-elevated hover:scale-105 w-full sm:w-auto max-w-xs mx-auto sm:max-w-none"
          >
            Contact Us Today
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};

export default About;
