import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import GitHubProfile from "@/components/GitHubProfile";
import Projects from "@/components/Projects";
import CertificationsSection from "@/components/CertificationsSection";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";
import GetInTouch from "@/components/GetInTouch";
import GuestbookSection from "@/components/GuestbookSection";
import Footer from "@/components/Footer";
import { getGitHubData, getGitHubContributions } from "@/lib/github";
import { certificates, isValidCertificate } from "@/data/certificates";
import { profile } from "@/data/profile";

export const revalidate = 3600;

export default async function Home() {
  const [github, contributions] = await Promise.all([
    getGitHubData(profile.githubUsername),
    getGitHubContributions(profile.githubUsername),
  ]);
  const certs = certificates.filter(isValidCertificate);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <GitHubProfile data={contributions} username={profile.githubUsername} />
        <Projects data={github} />
        <CertificationsSection items={certs} />
        <Journey />
        <Contact />
        <GetInTouch />
        <GuestbookSection />
      </main>
      <Footer />
    </>
  );
}
