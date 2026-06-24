import Navbar from "./components/Navbar";
import Intro from "./components/Intro";
import Experience from "./components/Experience";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import RecentBlogs from "./components/RecentBlogs";
import QuickCall from "./components/QuickCall";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main
      className="min-h-screen selection:bg-cyan-500/30"
      style={{ backgroundColor: "#0a0a0a" }}
    >
      <Navbar />
      <div className="flex flex-col gap-4 pb-10">
        <Intro />
        <Experience />
        <TechStack />
        <Projects />
        <Certifications />
        <RecentBlogs />
        <QuickCall />
      </div>

      <Footer />
    </main>
  );
}
