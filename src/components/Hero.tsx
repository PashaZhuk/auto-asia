export const Hero = () => {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2000" 
          alt="Авто из Азии" 
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-transparent to-slate-900/90"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter mb-6 drop-shadow-2xl italic">
          Твой идеальный <br/><span className="text-amber-500">авто из азии</span>
        </h1>
        <p className="text-slate-200 text-lg md:text-2xl mb-10 max-w-2xl mx-auto font-light drop-shadow-md">
          Привезем машину с аукционов Японии и Кореи под ключ. Экономия до 40% от рыночной цены РФ. Полный фотоотчет и прозрачный договор.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#catalog" className="bg-amber-500 hover:bg-amber-600 text-slate-900 px-12 py-5 rounded-xl font-black transition-all transform hover:scale-105 shadow-xl shadow-amber-500/20 text-center uppercase">
            Смотреть каталог
          </a>
          <a href="#contact" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-12 py-5 rounded-xl font-black transition-all text-center uppercase">
            Заказать расчет
          </a>
        </div>
      </div>
    </section>
  );
};