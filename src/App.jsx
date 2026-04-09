import { useState } from 'react';
import './App.css';

const CONTENT = {
  en: {
    nav: { features: 'Features', howItWorks: 'How it works', forWho: 'For who', getAccess: 'Get Early Access' },
    hero: {
      badge: 'Built for Moroccan COD businesses',
      title: ['Run your dropshipping', 'business from', 'one place.'],
      highlight: 'one place.',
      sub: 'Stocky gives you full control over your orders, stock, leads, and team — all in one dashboard built specifically for COD dropshipping in Morocco.',
      cta: 'Get Early Access',
      secondary: 'See how it works',
      scroll: 'Scroll to explore',
    },
    stats: [
      { num: '100%', label: 'Built for COD' },
      { num: '2', label: 'Courier integrations' },
      { num: '∞', label: 'Orders & leads' },
      { num: '24/7', label: 'Always available' },
    ],
    features: {
      tag: 'Everything you need',
      title: ['All your operations,', 'finally in one place.'],
      sub: 'No more spreadsheets, no more switching between apps. Stocky brings everything together.',
      items: [
        { icon: '📦', title: 'Order Management', desc: 'Track every order from pending to delivered. Bulk status updates, courier dispatch, and PDF upload all in one view.' },
        { icon: '🏪', title: 'Stock Control', desc: 'Real-time inventory across warehouses. Low stock alerts, quick arrivals, and automatic deduction on every order.' },
        { icon: '🎯', title: 'Lead Tracking', desc: 'Capture leads, confirm orders, and never lose a potential customer. One-click conversion from lead to order.' },
        { icon: '🚚', title: 'Courier Integration', desc: 'Native sync with Forcelog and Olivraison. Send orders, track deliveries, and auto-update statuses without lifting a finger.' },
        { icon: '👥', title: 'Team Management', desc: 'Add confirmers with custom permissions. Control who can view and edit each section of your business.' },
        { icon: '📊', title: 'Live Dashboard', desc: 'Revenue, delivery rates, low stock alerts, and team activity — all at a glance. Filter by day, week, or month.' },
      ],
    },
    howItWorks: {
      tag: 'How it works',
      title: ['From chaos to clarity', 'in minutes.'],
      steps: [
        { title: 'Create your account', desc: 'Sign up and set up your store in minutes. Add your products, variants, and warehouse locations.' },
        { title: 'Connect your couriers', desc: 'Link Forcelog or Olivraison with your API key. Order statuses will sync automatically.' },
        { title: 'Start taking orders', desc: 'Add orders manually, upload a pickup PDF, or convert leads directly. Stock is deducted automatically.' },
        { title: 'Track everything live', desc: 'Watch your dashboard update in real time — revenue, deliveries, stock levels, and team performance.' },
      ],
    },
    forWho: {
      tag: 'Who is Stocky for?',
      title: ['Made for the', 'Moroccan COD market.'],
      sub: 'Stocky is designed for the realities of cash-on-delivery dropshipping in Morocco.',
      items: [
        { icon: '🛍️', title: 'Solo Dropshippers', desc: 'Run your entire operation from one screen. No assistant needed.' },
        { icon: '🏢', title: 'Growing Stores', desc: 'Add team members, assign permissions, and scale without losing control.' },
        { icon: '📱', title: 'Mobile-First Teams', desc: 'Built to work perfectly on any device. Manage orders on the go.' },
        { icon: '🤝', title: 'COD-First Businesses', desc: 'Every feature is designed around cash-on-delivery workflows.' },
      ],
    },
    cta: {
      title: ['Ready to take control', 'of your business?'],
      sub: 'Join the waitlist and be the first to get access when Stocky opens to new users.',
      placeholder: 'Enter your email',
      btn: 'Join the Waitlist',
      note: 'Free to join. No spam. Ever.',
    },
    footer: {
      copy: '© 2026 Stocky. Built for Moroccan dropshippers.',
      links: ['Privacy', 'Contact'],
    },
  },
  fr: {
    nav: { features: 'Fonctionnalités', howItWorks: 'Comment ça marche', forWho: 'Pour qui', getAccess: 'Accès anticipé' },
    hero: {
      badge: 'Conçu pour le COD au Maroc',
      title: ['Gérez votre business', 'dropshipping depuis', 'un seul endroit.'],
      highlight: 'un seul endroit.',
      sub: 'Stocky vous donne le contrôle total de vos commandes, stock, leads et équipe — un seul tableau de bord pensé pour le COD au Maroc.',
      cta: 'Accès anticipé',
      secondary: 'Voir comment ça marche',
      scroll: 'Défiler pour explorer',
    },
    stats: [
      { num: '100%', label: 'Conçu pour le COD' },
      { num: '2', label: 'Intégrations livreurs' },
      { num: '∞', label: 'Commandes & leads' },
      { num: '24/7', label: 'Toujours disponible' },
    ],
    features: {
      tag: 'Tout ce dont vous avez besoin',
      title: ['Toutes vos opérations,', 'enfin en un seul endroit.'],
      sub: 'Fini les tableurs, fini les allers-retours entre applications. Stocky centralise tout.',
      items: [
        { icon: '📦', title: 'Gestion des commandes', desc: 'Suivez chaque commande de en attente à livré. Mises à jour en masse, expédition livreur et upload PDF.' },
        { icon: '🏪', title: 'Contrôle du stock', desc: 'Inventaire en temps réel. Alertes de stock bas, arrivages rapides et déduction automatique à chaque commande.' },
        { icon: '🎯', title: 'Suivi des leads', desc: 'Capturez vos leads et convertissez-les en commandes en un clic. Ne perdez plus aucun client potentiel.' },
        { icon: '🚚', title: 'Intégration livreurs', desc: 'Synchronisation native avec Forcelog et Olivraison. Envoyez et suivez vos commandes automatiquement.' },
        { icon: '👥', title: "Gestion d'équipe", desc: 'Ajoutez des confirmeurs avec des permissions personnalisées. Contrôlez qui peut voir et modifier chaque section.' },
        { icon: '📊', title: 'Dashboard en direct', desc: "Chiffre d'affaires, taux de livraison, alertes stock et activité équipe — tout d'un coup d'œil." },
      ],
    },
    howItWorks: {
      tag: 'Comment ça marche',
      title: ['Du chaos à la clarté', 'en quelques minutes.'],
      steps: [
        { title: 'Créez votre compte', desc: 'Inscrivez-vous et configurez votre boutique en quelques minutes. Ajoutez vos produits et entrepôts.' },
        { title: 'Connectez vos livreurs', desc: 'Liez Forcelog ou Olivraison avec votre clé API. Les statuts se synchronisent automatiquement.' },
        { title: 'Commencez à prendre des commandes', desc: 'Ajoutez manuellement, uploadez un PDF ou convertissez des leads. Le stock se déduit automatiquement.' },
        { title: 'Suivez tout en direct', desc: 'Regardez votre dashboard se mettre à jour en temps réel — revenus, livraisons, stock et équipe.' },
      ],
    },
    forWho: {
      tag: 'Pour qui est Stocky ?',
      title: ['Fait pour le marché', 'COD marocain.'],
      sub: 'Stocky est conçu pour les réalités du dropshipping COD au Maroc.',
      items: [
        { icon: '🛍️', title: 'Dropshippers solo', desc: 'Gérez toute votre opération depuis un seul écran.' },
        { icon: '🏢', title: 'Boutiques en croissance', desc: "Ajoutez des membres, assignez des permissions et scalez sans perdre le contrôle." },
        { icon: '📱', title: 'Équipes mobile-first', desc: 'Fonctionne parfaitement sur tous les appareils.' },
        { icon: '🤝', title: 'Business 100% COD', desc: 'Chaque fonctionnalité est pensée autour du cash-on-delivery.' },
      ],
    },
    cta: {
      title: ['Prêt à reprendre le contrôle', 'de votre business ?'],
      sub: "Rejoignez la liste d'attente et soyez parmi les premiers à accéder à Stocky.",
      placeholder: 'Votre email',
      btn: "Rejoindre la liste d'attente",
      note: 'Gratuit. Zéro spam.',
    },
    footer: {
      copy: '© 2026 Stocky. Conçu pour les dropshippers marocains.',
      links: ['Confidentialité', 'Contact'],
    },
  },
  ar: {
    nav: { features: 'المميزات', howItWorks: 'كيف يعمل', forWho: 'لمن', getAccess: 'الوصول المبكر' },
    hero: {
      badge: 'مصمم لأعمال COD المغربية',
      title: ['أدر تجارتك بالكامل', 'من مكان واحد.'],
      highlight: 'من مكان واحد.',
      sub: 'ستوكي يمنحك التحكم الكامل في طلباتك، مخزونك، عملاؤك المحتملين وفريقك — كل شيء في لوحة تحكم واحدة مصممة خصيصاً لـ COD في المغرب.',
      cta: 'الوصول المبكر',
      secondary: 'اكتشف كيف يعمل',
      scroll: 'مرر للاستكشاف',
    },
    stats: [
      { num: '100%', label: 'مصمم لـ COD' },
      { num: '2', label: 'تكاملات التوصيل' },
      { num: '∞', label: 'طلبات وعملاء' },
      { num: '24/7', label: 'متاح دائماً' },
    ],
    features: {
      tag: 'كل ما تحتاجه',
      title: ['جميع عملياتك،', 'في مكان واحد أخيراً.'],
      sub: 'لا مزيد من الجداول، لا مزيد من التنقل بين التطبيقات. ستوكي يجمع كل شيء.',
      items: [
        { icon: '📦', title: 'إدارة الطلبات', desc: 'تتبع كل طلب من المعلق إلى المسلم. تحديثات جماعية وإرسال للشركات وتحميل PDF.' },
        { icon: '🏪', title: 'التحكم في المخزون', desc: 'مخزون فوري عبر المستودعات. تنبيهات المخزون المنخفض والخصم التلقائي عند كل طلب.' },
        { icon: '🎯', title: 'تتبع العملاء المحتملين', desc: 'التقط العملاء وحولهم إلى طلبات بنقرة واحدة. لا تضيع أي فرصة بيع.' },
        { icon: '🚚', title: 'تكامل شركات التوصيل', desc: 'مزامنة مباشرة مع Forcelog وOlivraison. أرسل وتتبع تلقائياً.' },
        { icon: '👥', title: 'إدارة الفريق', desc: 'أضف موظفين مع صلاحيات مخصصة. تحكم في من يمكنه رؤية وتعديل كل قسم.' },
        { icon: '📊', title: 'لوحة تحكم مباشرة', desc: 'الإيرادات ومعدلات التسليم وتنبيهات المخزون — كل شيء في لمحة واحدة.' },
      ],
    },
    howItWorks: {
      tag: 'كيف يعمل',
      title: ['من الفوضى إلى الوضوح', 'في دقائق.'],
      steps: [
        { title: 'أنشئ حسابك', desc: 'سجل وأعد متجرك في دقائق. أضف منتجاتك وموقع مستودعاتك.' },
        { title: 'اربط شركات التوصيل', desc: 'اربط Forcelog أو Olivraison بمفتاح API. ستتزامن الحالات تلقائياً.' },
        { title: 'ابدأ باستقبال الطلبات', desc: 'أضف يدوياً، ارفع PDF، أو حول العملاء مباشرة. يُخصم المخزون تلقائياً.' },
        { title: 'تابع كل شيء مباشرة', desc: 'شاهد لوحتك تتحدث في الوقت الفعلي — إيرادات وتوصيل ومخزون وأداء الفريق.' },
      ],
    },
    forWho: {
      tag: 'لمن ستوكي؟',
      title: ['مصنوع لسوق', 'COD المغربي.'],
      sub: 'ستوكي مصمم لواقع الدروبشيبينغ بالدفع عند الاستلام في المغرب.',
      items: [
        { icon: '🛍️', title: 'بائعون منفردون', desc: 'أدر عملك كاملاً من شاشة واحدة. لا حاجة لمساعد.' },
        { icon: '🏢', title: 'متاجر في نمو', desc: 'أضف أعضاء وخصص صلاحيات وتوسع دون فقدان السيطرة.' },
        { icon: '📱', title: 'فرق على الهاتف', desc: 'يعمل بشكل مثالي على جميع الأجهزة. أدر طلباتك أثناء التنقل.' },
        { icon: '🤝', title: 'تجارة COD بالكامل', desc: 'كل ميزة مصممة حول سير عمل الدفع عند الاستلام.' },
      ],
    },
    cta: {
      title: ['مستعد للتحكم', 'في تجارتك؟'],
      sub: 'انضم إلى قائمة الانتظار وكن من أوائل من يصلون إلى ستوكي.',
      placeholder: 'أدخل بريدك الإلكتروني',
      btn: 'انضم إلى قائمة الانتظار',
      note: 'مجاني للانضمام. لا رسائل مزعجة.',
    },
    footer: {
      copy: '© 2026 ستوكي. مصنوع لتجار الدروبشيبينغ المغاربة.',
      links: ['الخصوصية', 'اتصل بنا'],
    },
  },
};

export default function App() {
  const [lang, setLang] = useState('en');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const t = CONTENT[lang];
  const isAr = lang === 'ar';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <div dir={isAr ? 'rtl' : 'ltr'}>
      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">Stocky</div>
        <div className="nav-links">
          <a href="#features">{t.nav.features}</a>
          <a href="#how-it-works">{t.nav.howItWorks}</a>
          <a href="#for-who">{t.nav.forWho}</a>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div className="lang-switcher">
            {['en','fr','ar'].map(l => (
              <button key={l} className={`lang-btn${lang === l ? ' active' : ''}`} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <a href="#cta" className="nav-cta nav-mobile-cta" style={{display:'block'}}>{t.nav.getAccess}</a>
          <a href="#cta" className="nav-cta" style={{display:'block'}} >{t.nav.getAccess}</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          {t.hero.badge}
        </div>
        <h1>
          {t.hero.title.map((line, i) => (
            <span key={i}>
              {line === t.hero.highlight ? <span>{line}</span> : line}
              {i < t.hero.title.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <p className="hero-sub">{t.hero.sub}</p>
        <div className="hero-actions">
          <a href="#cta" className="btn-primary">{t.hero.cta}</a>
          <a href="#how-it-works" className="btn-secondary">{t.hero.secondary}</a>
        </div>
        <div className="hero-scroll">
          <span>{t.hero.scroll}</span>
          <span className="hero-scroll-arrow">↓</span>
        </div>
      </section>

      {/* STATS */}
      <div className="stats">
        {t.stats.map((s, i) => (
          <div key={i} className="stat-item">
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* FEATURES */}
      <section id="features" className="section">
        <div className="section-tag">{t.features.tag}</div>
        <h2 className="section-title">
          {t.features.title.map((line, i) => (
            <span key={i}>{i === 1 ? <span style={{color:'var(--accent-soft)'}}>{line}</span> : line}{i < t.features.title.length - 1 && <br />}</span>
          ))}
        </h2>
        <p className="section-sub">{t.features.sub}</p>
        <div className="features-grid">
          {t.features.items.map((f, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="section">
          <div className="section-tag">{t.howItWorks.tag}</div>
          <h2 className="section-title">
            {t.howItWorks.title.map((line, i) => (
              <span key={i}>{i === 0 ? <span style={{color:'var(--accent-soft)'}}>{line}</span> : line}{i < t.howItWorks.title.length - 1 && <br />}</span>
            ))}
          </h2>
          <div className="steps">
            {t.howItWorks.steps.map((s, i) => (
              <div key={i} className="step">
                <div className="step-num">{i + 1}</div>
                <div className="step-body">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOR WHO */}
      <section id="for-who" className="section">
        <div className="section-tag">{t.forWho.tag}</div>
        <h2 className="section-title">
          {t.forWho.title.map((line, i) => (
            <span key={i}>{i === 1 ? <span style={{color:'var(--accent-soft)'}}>{line}</span> : line}{i < t.forWho.title.length - 1 && <br />}</span>
          ))}
        </h2>
        <p className="section-sub">{t.forWho.sub}</p>
        <div className="for-who-grid">
          {t.forWho.items.map((item, i) => (
            <div key={i} className="for-who-card">
              <div className="icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="cta-section">
        <h2>
          {t.cta.title.map((line, i) => (
            <span key={i}>{i === 0 ? <span style={{color:'var(--accent-soft)'}}>{line}</span> : line}{i < t.cta.title.length - 1 && <br />}</span>
          ))}
        </h2>
        <p>{t.cta.sub}</p>
        {submitted ? (
          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--green)' }}>
            ✓ You're on the list! We'll be in touch.
          </div>
        ) : (
          <form className="cta-form" onSubmit={handleSubmit}>
            <input
              className="cta-input"
              type="email"
              placeholder={t.cta.placeholder}
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>{t.cta.btn}</button>
          </form>
        )}
        <div style={{ marginTop: 16, fontSize: 13, color: 'var(--t3)' }}>{t.cta.note}</div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo">Stocky</div>
        <div className="footer-copy">{t.footer.copy}</div>
        <div className="footer-links">
          {t.footer.links.map((l, i) => <a key={i} href="#">{l}</a>)}
        </div>
      </footer>
    </div>
  );
}
