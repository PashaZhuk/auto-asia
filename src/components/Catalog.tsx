const CARS = [
  {
    id: 1,
    name: 'Toyota Crown 2021',
    price: '2 850 000',
    stats: '2.5 Hybrid | 4WD',
    badge: 'Аукцион 4.5',
    description: 'Состояние нового автомобиля. Полная пошлина, кнопка ЭРА-ГЛОНАСС установлена. Максимальная комплектация RS.',
    img: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Kia Sorento 2022',
    price: '3 400 000',
    stats: '2.2 Diesel | AT',
    badge: 'Из Кореи',
    description: 'Кожаный салон, панорамная крыша. Доставка из Сеула за 21 день. Полная история обслуживания.',
    img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Hyundai Tucson 2021',
    price: '2 450 000',
    stats: '1.6 Turbo | 4WD',
    badge: 'Под заказ',
    description: 'Идеальный городской кроссовер. Подогрев всех сидений, адаптивный круиз-контроль и удержание в полосе.',
    img: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1200&auto=format&fit=crop'
  }
];

export const Catalog = () => {
  return (
    <section id="catalog" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl md:text-6xl font-black mb-16 text-slate-900 tracking-tighter text-center uppercase italic">Популярные лоты</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {CARS.map((item) => (
            <div key={item.id} className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4 bg-amber-500 text-slate-900 px-4 py-1 rounded-lg text-xs font-black uppercase">
                  {item.badge}
                </div>
              </div>
              <div className="p-8">
                <div className="text-amber-600 text-xs font-bold uppercase mb-2 tracking-widest">{item.stats}</div>
                <h3 className="text-2xl font-black mb-3 text-slate-900">{item.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">{item.description}</p>
                <div className="flex justify-between items-center pt-6 border-t border-slate-100">
                  <span className="font-black text-2xl text-slate-900">{item.price} ₽</span>
                  <a href="#contact" className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-amber-500 hover:text-slate-900 transition-all uppercase text-xs">Узнать цену</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};