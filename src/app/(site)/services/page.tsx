import { Bot, Code2, Globe, Megaphone, Palette, ShieldCheck, Smartphone } from "lucide-react";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServiceBlock } from "@/components/services/ServiceBlock";
import { CTABanner } from "@/components/ui/CTABanner";

const PROCESS = ["Diagnose", "Architect", "Engineer", "Activate", "Optimize"];
const STATS = [
  { value: "Senior-led", label: "Execution" },
  { value: "Transparent", label: "Project scope" },
  { value: "Milestone-based", label: "Delivery" },
];

const SERVICES = [
  {
    id: "software-development", number: "01", icon: <Code2 size={20} />, title: "Software & Product Engineering",
    description: "Turn complex ideas into secure, scalable and commercially viable digital products. From customer-facing applications to enterprise systems, we engineer technology around your business objectives.",
    benefits: ["Secure, scalable architecture", "Built around business objectives", "Customer-facing and enterprise systems", "Maintainable long-term foundations"],
    image: "/images/services/software-development.jpg", imageLabel: "Software & Product Engineering", ctaLabel: "Explore Software Engineering", imagePosition: "right" as const,
  },
  {
    id: "website-design-development", number: "02", icon: <Globe size={20} />, title: "Website Development & Conversion Optimization",
    description: "Transform your website from a passive digital presence into an active business development asset designed to generate trust, qualified enquiries and revenue opportunities.",
    benefits: ["Trust-building digital presence", "Qualified enquiry generation", "Conversion-focused structure", "Revenue opportunity pathways"],
    image: "/images/services/software-development.jpg", imageLabel: "Websites That Convert", ctaLabel: "Explore Web Solutions", imagePosition: "left" as const,
  },
  {
    id: "mobile-application-development", number: "03", icon: <Smartphone size={20} />, title: "Mobile Application Development",
    description: "Create intuitive, high-performance mobile experiences that strengthen customer relationships, unlock new revenue channels and support your growth ambitions.",
    benefits: ["Intuitive mobile experiences", "High-performance delivery", "Stronger customer relationships", "New revenue channels"],
    image: "/images/services/software-development.jpg", imageLabel: "Mobile Experiences", ctaLabel: "Explore Mobile Solutions", imagePosition: "right" as const,
  },
  {
    id: "branding-identity", number: "04", icon: <Palette size={20} />, title: "Brand Strategy & Identity",
    description: "Develop a distinctive market position and brand experience that communicates your value, establishes credibility and makes your business easier to recognize and choose.",
    benefits: ["Distinctive market position", "Clear value communication", "Established credibility", "Recognizable brand experience"],
    image: "/images/services/branding-identity.jpg", imageLabel: "Brand Strategy & Identity", ctaLabel: "Explore Brand Strategy", imagePosition: "left" as const,
  },
  {
    id: "digital-marketing", number: "05", icon: <Megaphone size={20} />, title: "Digital Marketing & Growth",
    description: "Build a measurable customer acquisition system that connects audience research, content, advertising, landing pages and performance analytics.",
    benefits: ["Audience research", "Content and advertising", "Landing-page system", "Performance analytics"],
    image: "/images/services/digital-marketing-acceleration.jpg", imageLabel: "Digital Marketing & Growth", ctaLabel: "Explore Growth Solutions", imagePosition: "right" as const,
  },
  {
    id: "ai-automation", number: "06", icon: <Bot size={20} />, title: "AI & Business Process Automation",
    description: "Reduce repetitive workloads, eliminate operational bottlenecks and unlock greater productivity through intelligently designed AI-powered systems.",
    benefits: ["Reduced repetitive workloads", "Fewer operational bottlenecks", "Greater productivity", "Intelligently designed systems"],
    image: "/images/services/software-development.jpg", imageLabel: "AI & Automation", ctaLabel: "Explore AI Solutions", imagePosition: "left" as const,
  },
  {
    id: "cybersecurity-digital-resilience", number: "07", icon: <ShieldCheck size={20} />, title: "Cybersecurity & Digital Resilience",
    description: "Protect your digital assets and strengthen your technology infrastructure through security-conscious engineering, risk assessment and proactive protection.",
    benefits: ["Protected digital assets", "Stronger infrastructure", "Security-conscious engineering", "Risk assessment and proactive protection"],
    image: "/images/services/software-development.jpg", imageLabel: "Cybersecurity & Resilience", ctaLabel: "Explore Cybersecurity", imagePosition: "right" as const,
  },
];

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      {SERVICES.map((service) => (
        <ServiceBlock key={service.id} {...service} process={PROCESS} stats={STATS} ctaHref="/contact" />
      ))}
      <CTABanner
        heading="Your Next Stage of Growth Deserves the Right Technology Partner."
        subtext="Whether you have a clearly defined project or a complex business challenge that requires strategic clarity, let’s explore what is possible. No obligation. An honest conversation about your business, your objectives and the right way forward."
        primaryLabel="Book Your Strategy Call"
        primaryHref="/contact"
        secondaryLabel="Discuss Your Project"
        secondaryHref="/contact"
        variant="navy"
      />
    </main>
  );
}
