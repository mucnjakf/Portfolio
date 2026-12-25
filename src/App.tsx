import { useEffect, useState } from "react";
import ContactSection from "./components/contact/ContactSection.tsx";
import EducationSection from "./components/education/EducationSection.tsx";
import ExperienceSection from "./components/experience/ExperienceSection.tsx";
import Footer from "./components/navigation/Footer.tsx";
import NavBar from "./components/navigation/NavBar.tsx";
import ProfileSection from "./components/profile/ProfileSection.tsx";
import ProjectsSection from "./components/projects/ProjectsSection.tsx";
import SkillsSection from "./components/skills/SkillsSection.tsx";
import StudioSection from "./components/studio/StudioSection.tsx";
import SearchDialog from "./components/search/SearchDialog.tsx";
import { PlaceService } from "./services/placeService.ts";
import { SplashService } from "./services/splashService.ts";

function App() {
  const [isSearching, setIsSearching] = useState(false);
  const [skill, setSkill] = useState<{ name: string } | null>(null);

  useEffect(() => {
    PlaceService.find();
    SplashService.play();

    return PlaceService.keep();
  }, []);

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() === "k" &&
        (event.ctrlKey || event.metaKey) &&
        !event.shiftKey &&
        !event.altKey
      ) {
        event.preventDefault();
        setIsSearching((isOpen) => !isOpen);
      }
    };

    window.addEventListener("keydown", press);

    return () => window.removeEventListener("keydown", press);
  }, []);

  return (
    <>
      <a
        href="#content"
        className="fixed top-2.5 left-2.5 z-60 -translate-y-20 bg-ink px-[18px] py-3 text-paper focus:translate-y-0"
      >
        Skip to content
      </a>

      <NavBar onSearch={() => setIsSearching(true)} />

      <main id="content" tabIndex={-1} className="outline-none">
        <div className="sheet">
          <ProfileSection />
          <ProjectsSection />
          <StudioSection />
          <SkillsSection asked={skill} />
          <ExperienceSection />
          <EducationSection />
          <ContactSection />
        </div>
      </main>

      <Footer />

      {isSearching && (
        <SearchDialog
          onSkill={(name) => setSkill({ name })}
          onClose={() => setIsSearching(false)}
        />
      )}
    </>
  );
}

export default App;
