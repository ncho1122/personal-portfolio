import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import GitHubProfile from "@/components/GitHubProfile";
import Projects from "@/components/Projects";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getGitHubData } from "@/lib/github";
import { profile } from "@/data/profile";

// Fetch GitHub data server-side on each request (cached 1h inside the lib).
export const revalidate = 3600;

export default async function Home() {
  const github = await getGitHubData(profile.githubUsername);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <GitHubProfile data={github} />
        <Projects data={github} />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
