// src/data/articles.ts
import lostFoundImg from "@/assets/articles/lost_and_found_article.png";
import freedomImg from "@/assets/articles/holistic_wellness_article.jpeg";
import peerMotivatorsImg from "@/assets/articles/family_support_article.jpeg";

// export type Category = "Recovery" | "Wellness" | "Mental Health" | "Family";

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  //category: Category;
  readTime: number;
  date: string;
  author: string;
  image: string;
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
      <p>Fate intervened when his parents saw Mr. Biswas, the head of a <a href="https://ascendindiaseoblog.blogspot.com/2026/09/choosing-premium-rehab-centre-in.html">premium rehabilitation centre in Kolkata,</a> discussing addiction and psychosis on television. Recognizing a different philosophy of care, they reached out immediately.</p>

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

      <p>Today, Harsh lives in Pondicherry, happily married and raising a family. His story is a testament to the power of the <a href="https://ascendindiaseoblog.blogspot.com/2026/09/rehabilitation-centre-in-kolkata-how-to.html">right rehabilitation approach</a>—moving from 'Lost' to 'Found' through compassion, science, and holistic care.</p>
    `,
    // category: "Recovery",
    readTime: 10,
    date: "April 22, 2026",
    author: "Clinical Team",
    image: lostFoundImg,
    featured: true,
  },
  {
    id: "2",
    slug: "finding-freedom-through-de-addiction",
    title: "Finding Freedom Through De-addiction",
    excerpt:
      "Discover how the Narcotics Anonymous 'Basic Text' and the Twelve Steps provide a proven framework for sustainable de-addiction and emotional healing.",
    content: `
      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Finding Freedom Through <a href="https://ascendindiaseoblog.blogspot.com/2026/05/addiction-treatment-center-near-me.html">De-addiction</a></h2>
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
      <p>Another premium aspect of the Narcotics Anonymous Book is its focus on spiritual principles such as honesty, humility, acceptance, and service. These values are not tied to any religion, making the approach inclusive and universal.</p>
      
      <p>Practicing these principles daily helps individuals replace destructive patterns with healthy ones. Over time, de-addiction becomes not just a goal, but a way of life grounded in integrity and self-respect.</p>

      <blockquote>"De-addiction is a journey of transformation, not a single event. True recovery begins with hope."</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Conclusion</h2>
      <p>In a world where substance abuse challenges continue to evolve, the wisdom of the Narcotics Anonymous Book remains timeless. Its message is simple yet profound: no one has to face addiction alone. With guidance, support, and commitment, de-addiction is achievable. For anyone seeking a structured, compassionate, and proven path to recovery, this book serves as both a roadmap and a source of daily inspiration.</p>
    `,
    //category: "Wellness",
    readTime: 7,
    date: "April 18, 2026",
    author: "Clinical Team",
    image: freedomImg,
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
        <li><strong>Empathetic Execution:</strong> Correcting behaviors with empathy and culture, ensuring the patient's dignity remains intact.</li>
      </ul>

      <blockquote>"Recovery thrives in connection. Our peer motivators provide the empathy and lived experience necessary to turn a rigid schedule into a path of purpose."</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">Our Vision: Safety, Stability, and Sanity</h2>
      <p>The safety, stability, sobriety, and sanity of our patients are our first priorities. This vision is shared across our entire staff but is embodied most daily by our Peer Motivators. They interact most frequently with our patients, providing the constant, quiet support needed for long-term transformation.</p>
      
      <p>By ensuring that our motivators are equipped to deal with any situation that might catch others unprepared, we maintain a level of care that is truly premium. They don't just monitor progress; they inspire a new way of life.</p>
    `,
    // category: "Family",
    readTime: 8,
    date: "April 22, 2026",
    author: "Clinical Team",
    image: peerMotivatorsImg,
    featured: true,
  },
];
