import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PlatformModules } from './components/PlatformModules';
import { TechAndTimeline } from './components/TechAndTimeline';
import { FinancialsAndTeam } from './components/FinancialsAndTeam';
import { CompanyAndContact } from './components/CompanyAndContact';
import { ScrollProgressBar } from './components/MotionPrimitives';

export function App() {
  return (
    <div className="min-h-screen bg-[#050914] text-slate-50">
      <ScrollProgressBar />
      <Navbar />
      <main>
        <Hero />
        <PlatformModules />
        <TechAndTimeline />
        <FinancialsAndTeam />
        <CompanyAndContact />
      </main>
    </div>
  );
}

export default App;
