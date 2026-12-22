import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSkills from './components/AboutSkills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useTheme } from './hooks/useTheme';
import { useGitHubData } from './hooks/useGitHubData';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { profile, repos, loading, isFallback, errorMessage, lastSynced, refresh } =
    useGitHubData();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]" />
        <div className="absolute -top-40 left-1/2 h-[34rem] w-[52rem] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-[120px] dark:bg-indigo-500/20" />
        <div className="absolute right-[-10%] top-[28%] h-[28rem] w-[28rem] rounded-full bg-cyan-400/15 blur-[120px] dark:bg-cyan-500/12" />
        <div className="absolute bottom-[8%] left-[-8%] h-[24rem] w-[24rem] rounded-full bg-indigo-400/10 blur-[110px] dark:bg-indigo-600/12" />
      </div>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero
          profile={profile}
          repos={repos}
          loading={loading}
          isFallback={isFallback}
          errorMessage={errorMessage}
          onRefresh={refresh}
        />
        <AboutSkills repos={repos} />
        <Projects repos={repos} loading={loading} />
        <Contact profile={profile} />
      </main>

      <Footer isFallback={isFallback} lastSynced={lastSynced} />
    </div>
  );
}
