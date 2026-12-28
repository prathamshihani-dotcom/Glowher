import type { FaqItem } from "./types";

export interface GlowherLandingPage {
  slug: string;
  adGroup: string; // Google Ads ad group name, for our reference only. Never render it.
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sub: string;
  classesHeading: string;
  focus: { eyebrow: string; heading: string; intro: string; points: { title: string; description: string }[] };
  rhythmHeading: string;
  sessionHeading: string;
  resultsHeading: string;
  firstResults: string[]; // these transformation ids come first, the rest follow
  coachesHeading: string;
  pricingHeading: string;
  faqHeading: string;
  faqs: FaqItem[]; // shown above the existing FAQs
  finalHeading: string;
}

export const glowherLandingPages: GlowherLandingPage[] = [
  {
    slug: "face-yoga-classes-courses",
    adGroup: "Face Yoga Classes & Courses",
    metaTitle: "Online Face Yoga Classes and Courses | GlowHer by YogHer",
    metaDescription: "Live online face yoga classes with certified women instructors. 30 minutes, Monday to Friday, 12 batches a day. Face yoga course from ₹999.",
    h1: "Online Face Yoga Classes, Live with Certified Coaches",
    sub: "Learn face yoga online in a live 30-minute class, Monday to Friday. Your coach shows each movement, corrects your technique and helps you build a daily routine.",
    classesHeading: "See inside our live face yoga online classes.",
    focus: {
      eyebrow: "Face yoga course",
      heading: "What you learn in our face yoga course online.",
      intro: "This is a live face yoga course, not a set of recorded videos. You practise with a coach every weekday from home.",
      points: [
        { title: "Correct technique", description: "Wrong pressure or direction can crease the skin. Your coach corrects your hand placement during the live class." },
        { title: "Full face, every week", description: "Three face yoga classes cover the forehead, eyes, cheeks, jaw and neck. Two Abhyanga classes teach self-massage." },
        { title: "Timings that suit you", description: "Choose from 12 batches between 5:30 AM and 8:30 PM IST. All you need is a phone and clean hands." },
      ],
    },
    rhythmHeading: "Your weekly face yoga class schedule.",
    sessionHeading: "Inside a 30-minute online face yoga class.",
    resultsHeading: "Results from our face yoga classes.",
    firstResults: ["t-30-days", "t-21-days", "t-smile-lift"],
    coachesHeading: "Certified coaches for your face yoga classes.",
    pricingHeading: "Face yoga courses from ₹999.",
    faqHeading: "Questions about our face yoga classes.",
    faqs: [
      { question: "Are the face yoga classes live or recorded?", answer: "They are live on Google Meet. You can see your coach, ask questions and get your technique corrected in class." },
      { question: "How long is the face yoga course?", answer: "You can join for 30, 90, 180 or 365 days. Each class is 30 minutes, Monday to Friday." },
      { question: "Is this a face yoga teacher certification course?", answer: "No. This is a practice course for women who want to do face yoga for themselves, not a teacher training programme." },
      { question: "How do I choose the best face yoga classes online?", answer: "Check that the class is live, the coach is trained and you can ask questions. You can watch our class recordings on this page before you join." },
    ],
    finalHeading: "Join your first online face yoga class.",
  },
  {
    slug: "face-yoga-for-glowing-skin",
    adGroup: "Face Yoga for Glowing Skin",
    metaTitle: "Face Yoga for Glowing Skin | Live Online Classes | GlowHer",
    metaDescription: "Face yoga for glowing skin, taught live online. Facial movements and massage in 30 minutes, Monday to Friday, with certified women coaches. From ₹999.",
    h1: "Face Yoga for Glowing Skin, Live from Home",
    sub: "A 30-minute live class of face glow yoga and massage, Monday to Friday. Learn the right movements from certified women coaches, with no tools or costly products.",
    classesHeading: "See our live face yoga classes for glow.",
    focus: {
      eyebrow: "Yoga for face glow",
      heading: "How glowing skin yoga for the face works.",
      intro: "Dull skin often comes with tiredness, stress and tight facial muscles. Yoga for a glowing face works on movement, massage and relaxation together.",
      points: [
        { title: "Facial movement", description: "Each face glowing yoga exercise works the cheeks, forehead and the area around your eyes." },
        { title: "Gentle massage", description: "Light strokes help fresh blood flow to the skin and can ease morning puffiness, so your face looks brighter." },
        { title: "Less tension", description: "Releasing the jaw, brow and neck helps your face look relaxed and rested." },
      ],
    },
    rhythmHeading: "Your weekly plan for a glowing face.",
    sessionHeading: "30 minutes of face yoga for glow.",
    resultsHeading: "Glow results from our members.",
    firstResults: ["t-21-days", "t-smile-lift", "t-chat-review"],
    coachesHeading: "Coaches who teach face yoga for glowing skin.",
    pricingHeading: "Less than a facial. Glow classes all month.",
    faqHeading: "Questions about face yoga and glowing skin.",
    faqs: [
      { question: "Does face yoga give glowing skin?", answer: "Many members notice a fresher look and less puffiness with regular practice. Sleep, water, food and sun protection matter too. Results differ from person to person." },
      { question: "Which yoga is good for a clear and glowing face?", answer: "We combine face yoga for the cheeks, eyes and forehead with a light massage. Face yoga does not treat acne or pigmentation, so please see a dermatologist for those." },
      { question: "Can I do yoga for glowing face and skin every day?", answer: "Yes, if you use light pressure and clean hands. Avoid it over active acne, cuts, irritated skin or a recent facial treatment." },
    ],
    finalHeading: "Give your face 30 minutes. Let the glow build.",
  },
  {
    slug: "best-yoga-for-glowing-skin",
    adGroup: "Best Yoga for Glowing Skin",
    metaTitle: "Best Yoga for Glowing Skin: Learn It Live | GlowHer",
    metaDescription: "Looking for the best yoga for glowing skin? Learn face yoga and self-massage in live 30-minute online classes with certified women coaches. From ₹999.",
    h1: "Looking for the Best Yoga for Glowing Skin?",
    sub: "Try face yoga with a live coach. In 30 minutes a day you learn facial movements, massage and breathing that help your face look fresh and rested.",
    classesHeading: "Watch a real class before you join.",
    focus: {
      eyebrow: "What to look for",
      heading: "What the best face yoga for glowing skin includes.",
      intro: "One pose will not change your skin. The best yoga for face glow is a full routine that you can repeat every week.",
      points: [
        { title: "Work on every zone", description: "Cheeks, eyes, forehead, jaw and neck. Our three weekly face yoga classes cover all of them." },
        { title: "Massage as well as movement", description: "Two weekly Abhyanga classes teach warm-oil self-massage to help you relax and release tension." },
        { title: "A coach to correct you", description: "Rubbing too hard can irritate your skin. Your coach shows you how much pressure is right." },
      ],
    },
    rhythmHeading: "A full week of yoga for face glow.",
    sessionHeading: "What a glowing skin yoga class covers.",
    resultsHeading: "What regular face yoga did for our members.",
    firstResults: ["t-smile-lift", "t-21-days", "t-30-days"],
    coachesHeading: "Learn from certified face yoga coaches.",
    pricingHeading: "Face yoga for glowing skin, from ₹999.",
    faqHeading: "Choosing the best yoga for your skin.",
    faqs: [
      { question: "Which is the best yoga for glowing skin?", answer: "Face yoga with light massage works directly on the face, while full-body yoga helps with stress and sleep. Many women do both." },
      { question: "What is the best time to do yoga for face glow?", answer: "Any time you can do it regularly. Morning classes suit many women because the face can look puffy after sleep. We have 12 batches between 5:30 AM and 8:30 PM IST." },
      { question: "Can face yoga replace my skincare?", answer: "No. Keep your cleanser, moisturiser and sunscreen. Face yoga adds movement and massage to your routine." },
    ],
    finalHeading: "The best routine is the one you keep.",
  },
  {
    slug: "face-yoga-for-double-chin",
    adGroup: "Face Yoga for Double Chin",
    metaTitle: "Face Yoga for Double Chin | Live Online Classes | GlowHer",
    metaDescription: "Face yoga for double chin, jawline and neck. Learn chin and neck exercises live with certified women coaches, 30 minutes a day. From ₹999.",
    h1: "Face Yoga for Double Chin, Taught Live",
    sub: "Learn double chin yoga exercises for your chin, jaw and neck in a live 30-minute class. Certified women coaches correct your posture and technique as you practise.",
    classesHeading: "See how we practise face yoga live.",
    focus: {
      eyebrow: "Chin and neck",
      heading: "How double chin face yoga exercises can help.",
      intro: "A double chin can come from weight, posture, age, puffiness or family traits. Face yoga works on some of these, and it helps to know which.",
      points: [
        { title: "Tone the chin and neck", description: "Yoga for the double chin area uses slow resistance movements for the muscles under your chin and along your neck." },
        { title: "Fix the phone neck", description: "Looking down all day makes the chin area look heavier. Every class starts with gentle neck releases." },
        { title: "Ease puffiness", description: "Light massage from the chin towards the ears and neck can reduce a puffy, heavy look." },
      ],
    },
    rhythmHeading: "Your weekly plan for chin, jaw and neck.",
    sessionHeading: "Inside a class that works your chin and neck.",
    resultsHeading: "Double chin and jawline results from members.",
    firstResults: ["t-double-chin", "t-1-month-profile", "t-jawline"],
    coachesHeading: "Coaches who teach double chin face yoga.",
    pricingHeading: "Face yoga for double chin, from ₹999.",
    faqHeading: "Questions about yoga for double chin.",
    faqs: [
      { question: "Can face yoga reduce a double chin?", answer: "It can tone the muscles, improve neck posture and ease puffiness, which can make the area look firmer. It does not burn fat from one spot. If your double chin comes from weight, you will also need full-body exercise and better eating." },
      { question: "How often should I do yoga for face fat and double chin?", answer: "Regular practice matters more than long sessions. Our classes run Monday to Friday for 30 minutes, and visible toning usually takes about 4 to 6 weeks." },
      { question: "Is face yoga for double chin and jawline done together?", answer: "Yes. The chin, jaw and neck muscles work together, so our coaches train them in the same class." },
    ],
    finalHeading: "Give your chin and neck 30 minutes a day.",
  },
  {
    slug: "face-yoga-for-jawline",
    adGroup: "Face Yoga for Jawline",
    metaTitle: "Face Yoga for Jawline | Live Online Classes | GlowHer",
    metaDescription: "Face yoga for jawline with live coaching. Jaw, chin and neck movements in 30-minute online classes, Monday to Friday. Women only, from ₹999.",
    h1: "Face Yoga for Jawline, Live with a Coach",
    sub: "Practise jawline yoga in a live 30-minute online class. Learn safe jaw, chin and neck movements from certified women coaches who correct your technique.",
    classesHeading: "See our live face yoga classes in action.",
    focus: {
      eyebrow: "Jaw, chin and neck",
      heading: "What jawline face yoga works on.",
      intro: "Your jawline depends on bone shape, body fat, posture and muscle tone. Yoga for the jawline helps with posture and tone, and with the tightness many of us carry in the jaw.",
      points: [
        { title: "Tone around the jaw", description: "Controlled movements for the lower cheeks, chin and neck, done slowly and without strain." },
        { title: "Release a tight jaw", description: "Clenching from stress can leave the jaw tired. Massage helps the area relax." },
        { title: "Better neck posture", description: "A lifted head and long neck make your jawline easier to see straight away." },
      ],
    },
    rhythmHeading: "Your weekly plan for jaw and neck.",
    sessionHeading: "Inside a class that works your jawline.",
    resultsHeading: "Jawline results from our members.",
    firstResults: ["t-jawline", "t-30-days", "t-1-month-profile"],
    coachesHeading: "Coaches who teach face yoga for the jaw.",
    pricingHeading: "Jawline face yoga classes from ₹999.",
    faqHeading: "Questions about yoga for jawline.",
    faqs: [
      { question: "Does face yoga work for the jawline?", answer: "It can improve muscle tone, posture and puffiness around the jaw. It cannot change your bone shape or burn fat from one area. Results differ from person to person." },
      { question: "How long does jawline yoga take to show results?", answer: "Members usually notice less puffiness first. Visible toning generally takes about 4 to 6 weeks of regular practice." },
      { question: "Can I do face yoga if I have jaw pain?", answer: "If your jaw clicks, locks or hurts, please check with a dentist or doctor first. Tell your coach too, so she can skip movements that strain the jaw." },
    ],
    finalHeading: "Train your jawline the right way, live.",
  },
  {
    slug: "best-face-yoga-facial-exercises",
    adGroup: "Best Face Yoga & Facial Exercises",
    metaTitle: "Best Face Yoga and Facial Exercises, Live | GlowHer",
    metaDescription: "Want good facial exercises that you do correctly? Learn face yoga live online with certified women coaches. 30 minutes, Monday to Friday, from ₹999.",
    h1: "Looking for the Best Face Yoga and Facial Exercises?",
    sub: "Learn them live with a coach who corrects you. Our 30-minute online class covers facial exercises for the forehead, eyes, cheeks, jaw and neck.",
    classesHeading: "Watch our coaches teach facial exercises live.",
    focus: {
      eyebrow: "Good facial exercises",
      heading: "What good facial exercises have in common.",
      intro: "You can find hundreds of face yoga videos. The best facial exercises are the ones you do with the right form, often enough to matter.",
      points: [
        { title: "Slow and controlled", description: "The best yoga for face muscles uses small movements with light resistance, not hard pulling." },
        { title: "Balanced across the face", description: "Forehead, eyes, cheeks, jaw and neck all get attention through the week." },
        { title: "Checked by a coach", description: "Your coach sees when you frown, strain or press too hard, and corrects it in class." },
      ],
    },
    rhythmHeading: "A week of the best face yoga exercises.",
    sessionHeading: "Facial exercises in one 30-minute class.",
    resultsHeading: "Results from regular facial exercises.",
    firstResults: ["t-30-days", "t-21-days", "t-jawline"],
    coachesHeading: "Certified coaches for face yoga exercises.",
    pricingHeading: "Live face yoga from ₹999.",
    faqHeading: "Questions about facial exercises.",
    faqs: [
      { question: "What are the best facial exercises to start with?", answer: "Begin with gentle movements for the cheeks, eyes and neck, plus a light massage. Your coach will show you each one slowly in your first class." },
      { question: "Is face yoga the same as facial exercises?", answer: "Mostly. Face yoga combines facial exercises with massage, breathing and relaxation." },
      { question: "Is face yoga good for skin?", answer: "The best yoga for skin is gentle and regular. It helps you relax and can ease puffiness, but it does not replace skincare or treatment from a dermatologist." },
    ],
    finalHeading: "Do your facial exercises the right way.",
  },
];

export const getGlowherLandingPage = (slug: string) =>
  glowherLandingPages.find((page) => page.slug === slug);
