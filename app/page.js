import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Why from "@/components/Why";
import HowItWorks from "@/components/HowItWorks";
import Testimonial from "@/components/Testimonial";
import Figurines from "@/components/Figurines";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div
      id="top"
      style={{
        fontFamily: "var(--font-body)",
        background: "var(--cream-100)",
        color: "var(--ink-700)",
        overflowX: "hidden",
      }}
    >
      <Nav />
      <Hero />
      <Why />
      <HowItWorks />
      <Testimonial />
      <Figurines />
      <CTA />
      <Footer />
    </div>
  );
}
