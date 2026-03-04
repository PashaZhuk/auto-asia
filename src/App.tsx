import './App.css';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { Location } from './components/Location';
import { ContactForm } from './components/ContactForm';
import { Analytics } from "@vercel/analytics/react";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased selection:bg-amber-500 selection:text-white">
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter uppercase text-white">
            Auto<span className="text-amber-500">Asia</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest text-slate-300">
            <a href="#catalog" className="hover:text-amber-500 transition-colors">Авто в наличии</a>
            <a href="#location" className="hover:text-amber-500 transition-colors">Наш офис</a>
            <a href="#contact" className="hover:text-amber-500 transition-colors">Рассчитать авто</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <Catalog />
        <Location />
        <ContactForm />
      </main>

      <Analytics />

      <footer className="bg-slate-900 py-12 text-center text-slate-500 text-sm">
        <p>&copy; 2026 AutoAsia — прямые поставки авто из Японии, Кореи и Китая.</p>
      </footer>
    </div>
  );
}

export default App;