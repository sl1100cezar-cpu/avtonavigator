import { Search, MapPin, Plus, Heart, MessageCircle, UserRound, CarFront, House, Smartphone, BriefcaseBusiness, Wrench, Armchair, Shirt, Baby, Ellipsis, Compass, ArrowRight } from "lucide-react";

const categories = [
  { name: "Автомобили", icon: CarFront },
  { name: "Недвижимость", icon: House },
  { name: "Электроника", icon: Smartphone },
  { name: "Работа", icon: BriefcaseBusiness },
  { name: "Услуги", icon: Wrench },
  { name: "Для дома", icon: Armchair },
  { name: "Одежда", icon: Shirt },
  { name: "Детям", icon: Baby },
  { name: "Другое", icon: Ellipsis }
];

const ads = [
  { title: "Lada Vesta, 2021", price: "950 000 ₽", place: "Москва", category: "Автомобили", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&q=85" },
  { title: "2-комнатная квартира", price: "8 500 000 ₽", place: "Казань", category: "Недвижимость", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85" },
  { title: "Смартфон, отличное состояние", price: "45 000 ₽", place: "Санкт-Петербург", category: "Электроника", image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=900&q=85" },
  { title: "Угловой диван", price: "32 000 ₽", place: "Екатеринбург", category: "Для дома", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85" }
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Compass size={23}/></span><span>АвтоНавигатор<small>Объявления по всей России</small></span></a>
        <nav><a href="#categories">Категории</a><a href="#ads">Объявления</a><a href="#about">О проекте</a></nav>
        <div className="header-actions"><button className="icon-button" aria-label="Избранное"><Heart/></button><button className="icon-button" aria-label="Сообщения"><MessageCircle/></button><button className="profile"><UserRound size={17}/> Войти</button><button className="post-button"><Plus size={18}/> Разместить объявление</button></div>
      </header>

      <section className="hero">
        <div className="hero-copy"><span className="eyebrow">ПРОСТО. УДОБНО. ПО ВСЕЙ РОССИИ.</span><h1>Найдите то,<br/>что ищете</h1><p>Покупайте, продавайте и находите услуги<br className="desktop"/> в одном месте.</p></div>
        <div className="search-panel">
          <label><Search size={20}/><input placeholder="Что хотите найти? Например, автомобиль"/></label>
          <label><MapPin size={20}/><input placeholder="Город или регион" defaultValue="Вся Россия"/></label>
          <button>Найти объявления <ArrowRight size={18}/></button>
        </div>
        <div className="hero-note">Тысячи возможностей — рядом и по всей стране</div>
      </section>

      <section className="section" id="categories">
        <div className="section-heading"><div><span className="eyebrow">НАВИГАЦИЯ ПО САЙТУ</span><h2>Популярные категории</h2></div><a href="#categories">Все категории <ArrowRight size={16}/></a></div>
        <div className="category-grid">{categories.map(({name, icon: Icon}) => <a className="category-card" href="#ads" key={name}><span><Icon size={25}/></span><b>{name}</b></a>)}</div>
      </section>

      <section className="section ads-section" id="ads">
        <div className="section-heading"><div><span className="eyebrow">СЕЙЧАС НА ПЛОЩАДКЕ</span><h2>Свежие объявления</h2></div><a href="#ads">Смотреть все <ArrowRight size={16}/></a></div>
        <div className="ads-grid">{ads.map((ad) => <article className="ad-card" key={ad.title}><div className="ad-image"><img src={ad.image} alt={ad.title}/><button aria-label="В избранное"><Heart size={19}/></button></div><div className="ad-info"><span className="ad-category">{ad.category}</span><h3>{ad.title}</h3><strong>{ad.price}</strong><p><MapPin size={14}/>{ad.place}</p></div></article>)}</div>
      </section>

      <section className="seller-banner" id="about"><div><span className="eyebrow">ВАШИ ВОЗМОЖНОСТИ</span><h2>Есть что предложить?</h2><p>Разместите объявление и найдите покупателя по всей России.</p></div><button><Plus size={18}/> Подать объявление</button></section>
      <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><Compass size={21}/></span><span>АвтоНавигатор<small>Объявления по всей России</small></span></a><span>© 2026 АвтоНавигатор</span><div><a href="#about">О проекте</a><a href="#about">Помощь</a><a href="#about">Правила</a></div></footer>
    </main>
  );
}