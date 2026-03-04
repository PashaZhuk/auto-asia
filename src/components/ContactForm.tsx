export const ContactForm = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-black mb-4 text-slate-900 uppercase italic">Рассчитать стоимость</h2>
        <p className="text-slate-500 mb-10 text-lg font-light">
          Оставьте параметры желаемого авто, и мы пришлем варианты с аукционов в течение 30 минут.
        </p>
        <form className="space-y-4">
          <input 
            type="text" 
            placeholder="Марка и модель (например, Toyota Camry)" 
            className="w-full px-6 py-4 rounded-xl bg-slate-50 border-2 border-transparent focus:border-amber-500 focus:bg-white transition-all outline-none" 
          />
          <input 
            type="text" 
            placeholder="Ваш бюджет (в рублях)" 
            className="w-full px-6 py-4 rounded-xl bg-slate-50 border-2 border-transparent focus:border-amber-500 focus:bg-white transition-all outline-none" 
          />
          <input 
            type="tel" 
            placeholder="+7 (___) ___-__-__" 
            className="w-full px-6 py-4 rounded-xl bg-slate-50 border-2 border-transparent focus:border-amber-500 focus:bg-white transition-all outline-none" 
          />
          <button className="w-full bg-amber-500 text-slate-900 py-5 rounded-xl font-black shadow-lg shadow-amber-500/20 hover:bg-amber-600 transition-all transform active:scale-95 uppercase tracking-tighter">
            Получить подборку вариантов
          </button>
        </form>
        <p className="mt-6 text-[10px] text-slate-400 uppercase tracking-widest">
          Бесплатная консультация по таможенным пошлинам
        </p>
      </div>
    </section>
  );
};