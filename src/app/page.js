import Hero from '@/components/Hero';
import WorkshopDetails from '@/components/WorkshopDetails';
import LearningOutcomes from '@/components/LearningOutcomes';
import FAQ from '@/components/FAQ';
import RegistrationForm from '@/components/RegistrationForm';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-50 selection:bg-violet-500/30 selection:text-violet-200">
      <Hero />
      <WorkshopDetails />
      <LearningOutcomes />
      <FAQ />
      <RegistrationForm />
      <Footer />
    </div>
  );
}