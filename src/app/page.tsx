import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { FeaturedProperties } from "@/components/sections/FeaturedProperties";
import { Categories } from "@/components/sections/Categories";
import { About, WhyChooseUs } from "@/components/sections/About";
import { Agents } from "@/components/sections/Agents";
import { Testimonials } from "@/components/sections/Testimonials";
import { InquiryForm } from "@/components/sections/InquiryForm";
import { ListPropertyForm } from "@/components/sections/ListPropertyForm";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedProperties />
        <Categories />
        <About />
        <WhyChooseUs />
        <Agents />
        <Testimonials />
        <InquiryForm />
        <ListPropertyForm />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
