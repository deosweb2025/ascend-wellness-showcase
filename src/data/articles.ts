// src/data/articles.ts
import lostFoundImg from "@/assets/articles/lost_and_found_article.jpg";
import freedomImg from "@/assets/articles/holistic_wellness_article.jpeg";
import peerMotivatorsImg from "@/assets/articles/family_support_article.jpeg";
import infrastructureImg from "@/assets/AddPhotos/CommonArea1.jpg";
import westBengalRehabImg from "@/assets/AddPhotos/CommonArea3.jpg";
import clinicalTeamImg from "@/assets/AddPhotos/Doctor Consultation7.jpg";
import wfhSupportImg from "@/assets/AddPhotos/Accommodation3.jpg";
import programmeImg from "@/assets/AddPhotos/Doctor Consultation5.jpg";
import authorArjun from "@/assets/authors/author-arjun.webp";
import authorSourav from "@/assets/authors/author-sourav.webp";
import authorRitwik from "@/assets/authors/author-ritwik.webp";
import authorAnirban from "@/assets/authors/author-anirban.webp";
import authorSuman from "@/assets/authors/author-suman.webp";
import authorSayam from "@/assets/authors/author-sayam.webp";
import authorRahul from "@/assets/authors/author-rahul.webp";
import authorRohan from "@/assets/authors/author-rohan.webp";

export type ArticleCategory =
  | "Recovery Stories"
  | "Facility & Infrastructure"
  | "Clinical Team"
  | "Programmes & Care";

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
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

export const articles: Article[] = [
  {
    id: "1",
    slug: "lost-found-journey-back-to-life",
    title: "Lost & Found – A Journey Back to Life",
    excerpt:
      "The powerful true story of Harsh's journey from drug-induced psychosis in Europe to finding clarity and purpose through holistic rehabilitation in Kolkata.",
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">The Roots of a Global Journey</h2>
      <p>Harsh was born into a family of high achievers. With a father who was a Chartered Accountant and a mother who was a Doctor, his early life was shaped by the expectations of excellence. Born in France and raised in England, Harsh and his brother were eventually enrolled at The Doon School in India to ensure they remained connected to their cultural heritage.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Early Freedom and the Hidden Trap of Addiction</h2>
      <p>After graduation, Harsh moved to Amsterdam to study architecture. The newfound freedom of European student life, combined with exposure to potent substances like cannabis and LSD, proved to be a dangerous combination. What began as experimentation rapidly escalated into a full-blown addiction.</p>
      
      <p>The hallucinatory nature of these substances triggered a delusional state. Harsh began to believe he was the reincarnation of Lord Nataraja, performing cosmic dances in the streets—a tragic detachment from reality that led to his institutionalization abroad.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">The Struggle for Effective Treatment</h2>
      <p>His parents, now retired in India, rushed to his side. They brought him back home, seeking every possible medical and psychiatric solution. However, traditional psychiatry and heavy medication became a form of restraint rather than recovery. Harsh felt trapped, eventually leading to a desperate suicide attempt that shook his family to the core.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">A Turning Point: The Kolkata Connection</h2>
      <p>Fate intervened when his parents saw Mr. Biswas, the head of a <a href="/services/rehabilitation">premium rehabilitation centre in Kolkata</a>, discussing addiction and psychosis on television. Recognizing a different philosophy of care, they reached out immediately.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">A Holistic Path to Lasting Recovery</h2>
      <p>At our Kolkata facility, Harsh's treatment shifted from punishment to understanding. Under the guidance of Mr. Biswas and with the active involvement of his mother (a medical doctor), his heavy medications were carefully and responsibly tapered.</p>
      
      <p>Over twelve months, Harsh engaged in a comprehensive restoration process:</p>
      <ul>
        <li>Individual and group counselling sessions</li>
        <li>Behavioural restructuring and daily routines</li>
        <li>Community building and peer support</li>
        <li>Holistic restoration of mind and identity</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">A Life Reclaimed: From Crisis to Contribution</h2>
      <p>By 2007, Harsh was discharged—clean, grounded, and ready to re-enter the world. He didn't just survive; he thrived. He completed his architecture degree and found a unique purpose: restoring heritage structures without causing damage.</p>
      
      <blockquote>"Recovery is not just about stopping the drugs; it's about finding a purpose that is stronger than the addiction."</blockquote>

      <p>Today, Harsh lives in Pondicherry, happily married and raising a family. His story is a testament to the power of the <a href="/services">right rehabilitation approach</a>—moving from 'Lost' to 'Found' through compassion, science, and holistic care.</p>
    `,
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
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Finding Freedom Through <a href="/services/rehabilitation">De-addiction</a></h2>
      <p>De-addiction is not merely about quitting substances; it is about rebuilding a life with purpose, dignity, and inner peace. The Narcotics Anonymous Book, often referred to as the “Basic Text,” stands as one of the most trusted guides for individuals seeking long-term recovery from addiction. Rooted in lived experience and spiritual growth, this book has helped millions across the world embrace a drug-free life.</p>
      
      <p>At its core, the philosophy of Narcotics Anonymous revolves around hope, honesty, and community. The book does not promise instant change. Instead, it offers a structured, realistic, and compassionate pathway to sustainable de-addiction.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Understanding De-addiction Beyond Abstinence</h2>
      <p>One of the most powerful ideas in the Narcotics Anonymous Book is that addiction is a disease affecting the body, mind, and spirit. Therefore, de-addiction must also address all three dimensions. Simply stopping drug use is not enough; emotional healing and spiritual awakening are equally essential.</p>
      
      <p>The book emphasizes that recovery begins when an individual admits powerlessness over addiction. This acceptance is not weakness—it is the foundation of strength. By surrendering denial, a person opens the door to genuine de-addiction and long-term recovery.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">The Twelve Steps: A Proven Framework for De-addiction</h2>
      <p>A central pillar of the Narcotics Anonymous Book is the Twelve Steps. These steps guide individuals through self-examination, accountability, and personal transformation. Each step builds upon the previous one, creating a stable framework for de-addiction.</p>
      
      <h3 class="text-xl font-bold mt-8 mb-4 text-foreground">Key Benefits of the Twelve Steps:</h3>
      <ul>
        <li><strong>Self-awareness:</strong> Understanding the root causes of addiction</li>
        <li><strong>Emotional release:</strong> Letting go of guilt, shame, and resentment</li>
        <li><strong>Spiritual growth:</strong> Developing faith, purpose, and inner balance</li>
        <li><strong>Sustained recovery:</strong> Building habits that support lifelong de-addiction</li>
      </ul>

      <p>Rather than focusing on punishment or fear, the steps promote compassion, responsibility, and continuous improvement.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">The Power of Fellowship in De-addiction</h2>
      <p>The Narcotics Anonymous Book repeatedly highlights the importance of fellowship. Addiction thrives in isolation, while de-addiction flourishes in connection. Group meetings, shared stories, and mutual support create an environment where individuals feel understood rather than judged.</p>
      
      <p>This sense of belonging plays a critical role in preventing relapse. When people see others who have successfully achieved de-addiction, hope becomes tangible. The message is clear: recovery is possible for anyone, regardless of background or past mistakes.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Spiritual Principles That Support Recovery</h2>
      <p>Another vital aspect of the Narcotics Anonymous Book is its focus on spiritual principles such as honesty, humility, acceptance, and service. These values are not tied to any religion, making the approach inclusive and universal.</p>
      
      <p>Practicing these principles daily helps individuals replace destructive patterns with healthy ones. Over time, de-addiction becomes not just a goal, but a way of life grounded in integrity and self-respect.</p>

      <blockquote>"De-addiction is a journey of transformation, not a single event. True recovery begins with hope."</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Conclusion</h2>
      <p>In a world where substance abuse challenges continue to evolve, the wisdom of the Narcotics Anonymous Book remains timeless. Its message is simple yet profound: no one has to face addiction alone. With guidance, support, and commitment, de-addiction is achievable. For anyone seeking a structured, compassionate, and proven path to recovery, this book serves as both a roadmap and a source of daily inspiration.</p>
    `,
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
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Beyond Confinement: The Need for Motivation</h2>
      <p>When someone is kept confined against their wishes, they often face a psychological battle. Over time, a strict schedule—though essential for recovery—can start to feel like a burden rather than a cure. Dejection and negativity can set in if left unattended. At Ascend, we recognize that discipline and schedule are the foundations of success, but they require a human touch to remain sustainable.</p>
      
      <p>Staying on course in recovery is like staying in orbit; any deviation can lead to spiralling out of control. In the face of a reality that rewards persistence with healthy basics, many individuals previously chose the path of hedonism—an unrestrained pursuit of pleasure that eventually leads to self-destruction. Breaking this cycle requires more than just clinical intervention; it requires inspiration.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">A Human Solution: The Peer Motivator</h2>
      <p>We are acutely aware of the perils that await patients if they are left to make critical decisions before they are ready to handle even basic necessities like personal hygiene. While we work to gradually transform habits, ideologies, and personalities, we employ a dedicated team to monitor and maintain a positive mentality: the Peer Motivators.</p>
      
      <p>Our Peer Motivators are tasked with identifying barriers to willingness—those expressed or hidden issues that prevent a patient from fully engaging with their recovery. Without consistent motivation, regaining a footing in life becomes an uphill struggle.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Who are the Peer Motivators?</h2>
      <p>Our motivators are carefully handpicked individuals who have walked similar paths. Having found their own way out of addiction, they possess a unique skill set that enables them to intuitively evaluate a patient's needs. They are experts at:</p>
      <ul>
        <li><strong>Negating Tension:</strong> Restoring balance and smiles even in charged atmospheres.</li>
        <li><strong>Subtle Observation:</strong> Identifying emotional shifts through subtle hints that others might miss, without making the patient feel observed or uneasy.</li>
        <li><strong>Empathetic Execution:</strong> Correcting behaviours with empathy and culture, ensuring the patient's dignity remains intact.</li>
      </ul>

      <blockquote>"Recovery thrives in connection. Our peer motivators provide the empathy and lived experience necessary to turn a rigid schedule into a path of purpose."</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Our Vision: Safety, Stability, and Sanity</h2>
      <p>The safety, stability, sobriety, and sanity of our patients are our first priorities. This vision is shared across our entire staff and is embodied daily by our Peer Motivators. They interact most frequently with our patients, providing the constant, quiet support needed for long-term transformation.</p>
      
      <p>By ensuring that our motivators are equipped to deal with any situation that might catch others unprepared, we maintain a level of care that is truly premium. They don't just monitor progress; they inspire a new way of life.</p>
    `,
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
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Why Infrastructure Matters in Addiction Recovery</h2>
      <p>Recovery is deeply influenced by the environment in which healing takes place. Cold, overcrowded, or institutional spaces often heighten anxiety and resistance during early sobriety. At <a href="/about">ASCEND Rehabilitation Centre in Salt Lake, Kolkata</a>, our infrastructure is purpose-built to replace fear and stigma with warmth, safety, and serenity.</p>
      
      <p>Situated in FF Block, Sector 3, Salt Lake (near Water Tank No. 12), our campus combines peaceful residential comfort with immediate accessibility to leading hospitals, local markets, Nicco Park, Kolkata Airport (9.8 km), and Sealdah Railway Station (7.4 km).</p>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Flexible, Hygienic Accommodation Options</h2>
      <p>Every individual and family has distinct comfort and budget preferences. Rather than offering a one-size-fits-all ward, our <a href="/gallery">facility in Salt Lake</a> features thoughtfully maintained living spaces across multiple tiers:</p>
      <ul>
        <li><strong>Private Single-Bed Rooms:</strong> Quiet, dignified suites for residents seeking maximum privacy during their recovery journey.</li>
        <li><strong>Double-Occupancy Rooms:</strong> Balanced shared suites designed with modern amenities and supportive companionship.</li>
        <li><strong>Five-Sharing &amp; Dormitory Options:</strong> Clean, structured community rooms that encourage accountability and peer fellowship.</li>
        <li><strong>Dedicated Facilities for Women:</strong> Separate living quarters and female support staff ensuring safety, privacy, and comfort.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Clinical Suites, Nutrition &amp; Everyday Amenities</h2>
      <p>Beyond comfortable bedrooms, ASCEND's infrastructure supports whole-person wellness from morning meditation to evening reflection:</p>
      <ul>
        <li><strong>Dedicated Consultation &amp; Therapy Rooms:</strong> Private spaces for psychiatric evaluations, CBT sessions, and confidential family counselling.</li>
        <li><strong>Professional Kitchen &amp; Dining Hall:</strong> Fresh, balanced vegetarian and non-vegetarian meals prepared daily with customized dietary adjustments for medical needs.</li>
        <li><strong>Wellness &amp; Recreation Spaces:</strong> On-site gym, swimming pool, café, landscaped garden, lounge with TV and sound system, and indoor games such as carom.</li>
        <li><strong>Modern Connectivity &amp; Security:</strong> High-speed Wi-Fi across the campus and individual metal lockers in every resident's space for safeguarding personal valuables.</li>
      </ul>

      <blockquote>"A calm, dignified environment does not merely house recovery—it actively restores self-respect from day one."</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Monitored Freedom Without Lockdown Stress</h2>
      <p>ASCEND is not a harsh lockdown facility. Residents experience structured freedom within a 24/7 medically supervised, safe environment. To view our rooms, consultation areas, and dining spaces firsthand, explore our <a href="/gallery">photo gallery</a> or <a href="/contact">schedule a confidential campus visit</a>.</p>
    `,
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
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Setting the Gold Standard for Rehabilitation in West Bengal</h2>
      <p>When families search for the <a href="/services/rehabilitation">best rehabilitation centre in West Bengal</a>, they are rarely looking for luxury alone—they are looking for clinical reliability, transparency, ethical treatment, and lasting outcomes. Over more than 15 years of dedicated service, ASCEND has earned the trust of over 1,000 families across Kolkata, West Bengal, North-East India, and beyond.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Licensed, Transparent &amp; Strictly Confidential</h2>
      <p>Trust begins with verified credentials and clear ethics. Unlike unregulated centres, ASCEND operates with full institutional accountability:</p>
      <ul>
        <li><strong>Government Licensing &amp; Recognition:</strong> Licensed by the Government of West Bengal (Health Department) and recognized by the Government of India.</li>
        <li><strong>100% Confidentiality:</strong> Private admissions never create police or government records unless legally court-mandated, and all medical records remain strictly protected.</li>
        <li><strong>Zero Hidden Charges:</strong> All accommodation, dietary, clinical, and medication costs are clearly outlined upfront during admission, with guidance on insurance paperwork and flexible payment support where genuinely needed.</li>
        <li><strong>Inclusive &amp; Non-Discriminatory Care:</strong> Respectful, evidence-based programmes tailored for men, women, adolescents, and LGBTQ+ individuals.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Complete Continuum of Care Under One Roof</h2>
      <p>Addiction and co-occurring mental health disorders require layered medical and psychological support—not isolated, short-term fixes. At ASCEND, residents and outpatients move seamlessly through every stage of healing:</p>
      <ul>
        <li><strong>Medically Supervised Detoxification:</strong> Safe withdrawal protocols managed round-the-clock by certified doctors and nursing staff.</li>
        <li><strong>24/7 Residential Rehabilitation:</strong> Open every day, 24×7, combining psychiatric care, CBT, 12-Step recovery, and lived-experience peer mentorship (30 to 180 days based on clinical progress).</li>
        <li><strong>Psychological &amp; Psychiatric OPD:</strong> Open Tuesday to Sunday (11:00 AM – 8:00 PM; closed Mondays) for outpatient counselling, dual-diagnosis care, stress, and anxiety.</li>
        <li><strong>Post-Rehabilitation Daycare &amp; Family Support:</strong> Structured 30–90 day aftercare plus thrice-monthly physical and virtual family sessions.</li>
      </ul>

      <blockquote>"True premium care means combining world-class clinical standards with unconditional human dignity."</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Begin with a Confidential Consultation</h2>
      <p>Whether you are seeking immediate residential admission for alcohol or substance dependence, or confidential outpatient guidance in Kolkata, our intake team is available 24/7. <a href="/contact">Reach out to ASCEND today</a> or call +91 93318 68412 to speak directly with a specialist.</p>
    `,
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
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Why Multidisciplinary Clinical Expertise Is Essential</h2>
      <p>Substance dependence and behavioural addictions rarely exist in isolation. They frequently intertwine with underlying depression, anxiety, trauma, sleep disturbances, and physical health complications—a clinical reality known as <strong>dual diagnosis</strong>. Effective recovery demands a coordinated medical and psychological team rather than guesswork.</p>
      
      <p>At <a href="/services/opd">ASCEND's Psychological &amp; Psychiatric Centre in Salt Lake, Kolkata</a>, every resident and outpatient benefits from the combined expertise of senior psychiatrists, clinical psychologists, a general physician, and veteran peer motivators.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Senior MD Psychiatrists</h2>
      <p>Our board-certified psychiatrists oversee safe medical detoxification, dual-diagnosis psychiatric evaluations, and evidence-based medication management—using medication only when clinically necessary:</p>
      <ul>
        <li><strong>Dr. Suparna Roy Chatterjee</strong> — MD (Psychiatry)</li>
        <li><strong>Dr. Arunangshu Poddar</strong> — MD (Psychiatry)</li>
        <li><strong>Dr. Shiladitya Mukherjee</strong> — MD (Psychiatry)</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">M.Phil Clinical Psychologists</h2>
      <p>Addiction recovery requires uncovering root emotional triggers, rebuilding thought patterns, and strengthening family dynamics. Our qualified clinical psychologists deliver structured psychotherapy, Cognitive Behavioural Therapy (CBT), psychological assessments, and family counselling:</p>
      <ul>
        <li><strong>Ms. Pallavi Majumder</strong> — M.Phil in Clinical Psychology</li>
        <li><strong>Ms. Sucheta Chowdhury</strong> — M.Phil in Clinical Psychology</li>
        <li><strong>Ms. Bipasa Mondal</strong> — M.Phil in Clinical Psychology</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Dedicated General Physician &amp; 24/7 Medical Oversight</h2>
      <p>Long-term substance use affects nutrition, liver health, cardiovascular stability, and immunity. Our in-house general physician, <strong>Dr. N. K. Mondal (M.B.B.S)</strong>, monitors everyday physical health, manages comorbid medical conditions, and ensures safe physical stabilization alongside our nursing staff.</p>

      <blockquote>"When psychiatry, clinical psychology, general medicine, and lived-experience peer support work together, recovery becomes both medically safe and deeply sustainable."</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">OPD &amp; Residential Care Availability</h2>
      <p>Our <a href="/services/opd">Psychological &amp; Psychiatric OPD</a> is open <strong>Tuesday to Sunday from 11:00 AM to 8:00 PM</strong> (closed on Mondays) for outpatient consultations in English, Hindi, and Bengali. For inpatient admissions and medical emergencies, our <a href="/services/rehabilitation">residential rehabilitation facility</a> operates <strong>24/7 every day of the year</strong>. <a href="/contact">Book an appointment</a> with our clinical team today.</p>
    `,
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
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Recovery Should Not Cost You Your Career or Education</h2>
      <p>One of the biggest reasons working professionals, entrepreneurs, and university students delay seeking rehabilitation is the fear of losing their livelihood or falling behind academically. Many traditional centres enforce months of complete digital isolation, forcing individuals to choose between their job and their health.</p>
      
      <p>At <a href="/services/rehabilitation">ASCEND – Premium Rehabilitation Centre in Kolkata</a>, we have designed a modern, structured recovery model that supports both healing and professional continuity.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Mobile Phones &amp; Laptops Allowed After Stabilization</h2>
      <p>We understand that remote work, client calls, and coursework are real-world responsibilities. At ASCEND, residents are permitted to bring their personal laptops and mobile phones under clear, therapeutic guidelines:</p>
      <ul>
        <li><strong>Focus on Safe Detox First:</strong> During the initial medical detoxification and stabilization phase, devices are securely stored so the resident can rest and recover without external stress.</li>
        <li><strong>Secure Personal Metal Lockers:</strong> Every resident is provided with an individual metal locker for the safe storage of laptops, smartphones, and personal valuables.</li>
        <li><strong>High-Speed Campus Wi-Fi:</strong> Reliable, high-speed internet across our Salt Lake facility supports video calls, cloud workflows, and online university classes.</li>
        <li><strong>Dedicated Daily Schedule Windows:</strong> Once medically cleared, residents get structured break intervals within their daily routine to check in with work, complete assignments, or video-call family members.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Balancing Productivity with Therapeutic Accountability</h2>
      <p>Unrestricted screen time without guidance can trigger workaholism or relapse. That is why our clinical psychologists and peer motivators help working residents build healthy boundaries—separating focused work hours from therapy, mindfulness, physical exercise, and rest.</p>

      <blockquote>"You do not have to pause your career to reclaim your life. Structured recovery teaches you how to work, lead, and live sober."</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Complete Discretion for Executives &amp; Students</h2>
      <p>Your admission at ASCEND is strictly confidential—no employer notifications, no public records, and full privacy during work calls from private or quiet study spaces. Have questions about bringing your laptop or planning WFH schedules? Read our <a href="/faq">FAQs</a> or <a href="/contact">speak with our intake coordinator</a>.</p>
    `,
    category: "Programmes & Care",
    tags: ["Work From Home", "Working Professionals", "Laptop Allowed", "Confidential Rehab"],
    keywords:
      "work from home rehab kolkata, laptop allowed rehabilitation centre india, working professionals de-addiction kolkata, executive rehab salt lake",
    readTime: 5,
    date: "June 14, 2026",
    author: "Ritwik Mukherjee",
    authorAvatar: authorRitwik,
    image: wfhSupportImg,
    ogImageWidth: 1400,
    ogImageHeight: 933,
    featured: true,
  },
  {
    id: "8",
    slug: "well-designed-rehabilitation-programme-individual-recreation-group-counselling",
    title: "Inside Our Rehabilitation Programme: Individual Therapy, Recreation & Group Counselling",
    excerpt:
      "Explore how ASCEND's structured daily rehabilitation programme blends individual therapy, group counselling, 12-Step sessions, nutritious meals, and holistic recreation for lasting recovery.",
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">A Well-Designed Programme Built for Whole-Person Healing</h2>
      <p>Overcoming alcohol, drug, or behavioural addiction requires far more than detoxifying the body. Without addressing emotional pain, daily habits, social isolation, and stress triggers, relapse remains a constant risk. At <a href="/services/rehabilitation">ASCEND in Salt Lake, Kolkata</a>, our 30-to-180-day residential programme follows a carefully balanced daily rhythm uniting clinical science with human connection.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">1. Individual Therapy: Personalized Clinical Attention</h2>
      <p>Following an initial common stabilization phase, every patient's treatment plan is tailored to their unique history, diagnosis, and goals. Through one-on-one sessions with our <a href="/services/opd">MD psychiatrists and M.Phil clinical psychologists</a>, residents engage in:</p>
      <ul>
        <li><strong>Cognitive Behavioural Therapy (CBT):</strong> Identifying high-risk thought loops and building practical coping strategies.</li>
        <li><strong>Trauma &amp; Dual-Diagnosis Care:</strong> Addressing co-occurring depression, anxiety, grief, or work stress alongside addiction.</li>
        <li><strong>Relapse Prevention Planning:</strong> Mapping personal triggers and actionable safeguards before discharge.</li>
      </ul>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">2. Group Counselling &amp; Family Involvement</h2>
      <p>Addiction thrives in secrecy and isolation; recovery grows stronger in shared honesty. Our structured group counselling and 12-Step fellowship meetings create a respectful, judgment-free circle where residents learn from peers and veteran motivators.</p>
      <p>Because addiction impacts the entire household, our <a href="/services/family">Family Support &amp; Counselling</a> programme also conducts regular group family sessions—held both physically and virtually three times a month—alongside individual family consultations on demand.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">3. Recreation, Fitness &amp; Mindful Daily Routine</h2>
      <p>Joy and physical vitality are essential parts of sustainable sobriety. A healthy daily schedule at ASCEND ensures residents never feel idle or confined, incorporating:</p>
      <ul>
        <li><strong>Yoga &amp; Non-Religious Meditation:</strong> Morning mindfulness practices that calm the nervous system regardless of personal faith.</li>
        <li><strong>Active Fitness &amp; Leisure:</strong> Access to an on-site gym, swimming pool, landscaped garden, café, sound system, television, and indoor games like carom.</li>
        <li><strong>Nutritious, Tasty Meals:</strong> Timely vegetarian and non-vegetarian meals crafted for physical restoration and comfort.</li>
        <li><strong>Reflection &amp; Post-Discharge Continuity:</strong> Evening reflection groups and seamless transition into our 30–90 day <a href="/services/daycare">Post-Rehabilitation Daycare</a>.</li>
      </ul>

      <blockquote>"Structure creates safety, individual therapy brings clarity, group counselling builds brotherhood, and healthy recreation restores the joy of living sober."</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Start a Personalized Recovery Plan Today</h2>
      <p>Every recovery journey is unique—whether it involves residential admission, outpatient counselling, or post-rehab daycare. <a href="/contact">Contact our Salt Lake centre</a> or call +91 93318 68412 (open 24/7 for rehabilitation support) to speak with our clinical intake team.</p>
    `,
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
];
