import Navbar from "@/components/layout/Navbar";
import BackToTop from "@/components/layout/BackToTop";
import Projects from "@/components/sections/Projects";
import Footer from "@/components/sections/Footer";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Your Name",
  description: "A collection of projects built by Your Name",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-background text-foreground pt-32 pb-40">
        <Container>
          <SectionHeading>All Projects</SectionHeading>
        </Container>
        <div className="mt-12">
          <Projects />
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
