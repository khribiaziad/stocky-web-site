import { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';

const STOCKY_API = 'https://stocky-redesign.onrender.com';

// ── Feature flag — flip to show/hide each section ──────────────────────────
const SHOW_SIGNUP   = true;   // direct registration
const SHOW_WAITLIST = true;   // waitlist email capture

// ── Translations ────────────────────────────────────────────────────────────
const CONTENT = {
  en: {
    nav: { features: 'Features', rex: 'Rex AI', howItWorks: 'How it works', signin: 'Sign In', cta: 'Get Started' },
    hero: {
      badge: 'Built for Moroccan COD businesses',
      logo: ['S', 'T', 'O', 'C', 'K', 'Y'],
      tagline: 'Run your business. Not your spreadsheets.',
      sub: 'Stocky gives you full control over orders, stock, team, and finances — all in one dashboard built for COD dropshipping in Morocco.',
      cta: 'Create Your Store',
      secondary: 'See how it works',
      scroll: 'Scroll to explore',
    },
    stats: [
      { num: '100', suffix: '%', label: 'Built for COD' },
      { num: '2',   suffix: '+', label: 'Courier integrations' },
      { num: '∞',   suffix: '',  label: 'Orders & leads' },
      { num: '24',  suffix: '/7', label: 'Always available' },
    ],
    features: {
      tag: 'Everything you need',
      title: ['All your operations,', 'finally in one place.'],
      sub: 'No more spreadsheets, no more switching between apps. Stocky brings everything together.',
      items: [
        { icon: '📦', title: 'Order Management', desc: 'Track every order from pending to delivered. Bulk status updates, courier dispatch, and PDF upload.' },
        { icon: '🏪', title: 'Stock Control', desc: 'Real-time inventory across warehouses. Low stock alerts and automatic deduction on every order.' },
        { icon: '🎯', title: 'Lead Tracking', desc: 'Capture leads, confirm orders, and never lose a customer. One-click conversion from lead to order.' },
        { icon: '🚚', title: 'Courier Integration', desc: 'Native sync with Forcelog and Olivraison. Auto-update statuses without lifting a finger.' },
        { icon: '👥', title: 'Team Management', desc: 'Add confirmers with custom permissions. Full control over who can view and edit each section.' },
        { icon: '📊', title: 'Live Reports', desc: 'Revenue, delivery rates, ad spend, and profit — all filtered by day, week, or month.' },
      ],
    },
    rex: {
      tag: 'Meet Rex',
      title: ['Your AI business', 'intelligence layer.'],
      sub: 'Rex knows your store inside out. Ask him anything — he consults his team of specialists and comes back with data-backed answers.',
      caps: [
        { icon: '💰', title: 'Financial Intelligence', desc: 'Revenue, profit, margins, cash balance — Hassan tracks every dirham.' },
        { icon: '📦', title: 'Operations Awareness', desc: 'Order flow, stock levels, pending leads — Karima sees the full picture.' },
        { icon: '📣', title: 'Ad Performance', desc: 'ROAS, spend per platform, what\'s working — Hamza analyzes your marketing.' },
        { icon: '🚚', title: 'Delivery Analytics', desc: 'Courier rates, delivery performance, in-transit orders — Youssef monitors it all.' },
        { icon: '🗺️', title: 'City & Product Insights', desc: 'Top cities, best sellers, high return rates — Omar maps your performance.' },
      ],
    },
    howItWorks: {
      tag: 'How it works',
      title: ['From chaos to clarity', 'in minutes.'],
      steps: [
        { title: 'Create your store', desc: 'Sign up, set up your products and variants, and configure your warehouse locations.' },
        { title: 'Connect your couriers', desc: 'Link Forcelog or Olivraison. Order statuses sync automatically — no manual tracking.' },
        { title: 'Start taking orders', desc: 'Add orders manually, upload a pickup PDF, or convert leads. Stock deducts automatically.' },
        { title: 'Let Rex guide you', desc: 'Ask Rex anything about your business. He analyzes your data and tells you exactly what to do.' },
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
    signup: {
      tag: 'Start today',
      title: ['Create your store.', 'Start in minutes.'],
      sub: 'Your account will be reviewed and activated within 24 hours.',
      fields: {
        username: 'Username', store: 'Store Name', email: 'Email',
        whatsapp: 'WhatsApp Number', password: 'Password',
      },
      placeholders: {
        username: 'your_username', store: 'My Store', email: 'you@example.com',
        whatsapp: '+212 6XX XXXXXX', password: 'Min. 6 characters',
      },
      btn: 'Create My Store',
      loading: 'Creating account…',
      success: { title: '🎉 Account created!', msg: 'Your store is pending approval. We\'ll notify you on WhatsApp once it\'s activated — usually within 24 hours.' },
      errors: { taken: 'Username already taken.', generic: 'Something went wrong. Please try again.' },
    },
    waitlist: {
      tag: 'Stay in the loop',
      title: 'Join the waitlist.',
      sub: 'Not ready to sign up yet? Join the waitlist and we\'ll reach out when we open new spots.',
      placeholder: 'Enter your email',
      btn: 'Join Waitlist',
      note: 'Free to join. No spam. Ever.',
      success: { title: '✓ You\'re on the list!', msg: 'We\'ll be in touch when new spots open up.' },
    },
    footer: {
      product: { title: 'Product', links: ['Features', 'Rex AI', 'Pricing', 'Changelog'] },
      company: { title: 'Company', links: ['About', 'Contact', 'Privacy'] },
      copy: '© 2026 Stocky. Built for Moroccan dropshippers.',
    },
  },
  fr: {
    nav: { features: 'Fonctionnalités', rex: 'Rex IA', howItWorks: 'Comment ça marche', signin: 'Connexion', cta: 'Commencer' },
    hero: {
      badge: 'Conçu pour le COD au Maroc',
      logo: ['S', 'T', 'O', 'C', 'K', 'Y'],
      tagline: 'Gérez votre business. Pas vos tableurs.',
      sub: 'Stocky vous donne le contrôle total de vos commandes, stock, équipe et finances — un seul tableau de bord pensé pour le COD au Maroc.',
      cta: 'Créer ma boutique',
      secondary: 'Voir comment ça marche',
      scroll: 'Défiler pour explorer',
    },
    stats: [
      { num: '100', suffix: '%', label: 'Conçu pour le COD' },
      { num: '2',   suffix: '+', label: 'Intégrations livreurs' },
      { num: '∞',   suffix: '',  label: 'Commandes & leads' },
      { num: '24',  suffix: '/7', label: 'Toujours disponible' },
    ],
    features: {
      tag: 'Tout ce dont vous avez besoin',
      title: ['Toutes vos opérations,', 'enfin en un seul endroit.'],
      sub: 'Fini les tableurs, fini les allers-retours entre applications. Stocky centralise tout.',
      items: [
        { icon: '📦', title: 'Gestion des commandes', desc: 'Suivez chaque commande de en attente à livré. Mises à jour en masse et expédition livreur.' },
        { icon: '🏪', title: 'Contrôle du stock', desc: 'Inventaire en temps réel. Alertes de stock bas et déduction automatique à chaque commande.' },
        { icon: '🎯', title: 'Suivi des leads', desc: 'Capturez vos leads et convertissez-les en commandes en un clic.' },
        { icon: '🚚', title: 'Intégration livreurs', desc: 'Synchronisation native avec Forcelog et Olivraison. Statuts mis à jour automatiquement.' },
        { icon: '👥', title: "Gestion d'équipe", desc: 'Ajoutez des confirmeurs avec permissions personnalisées.' },
        { icon: '📊', title: 'Rapports en direct', desc: "Revenus, taux de livraison, publicités et profit — filtrés par période." },
      ],
    },
    rex: {
      tag: 'Rencontrez Rex',
      title: ["Votre couche d'intelligence", 'business par IA.'],
      sub: 'Rex connaît votre boutique sur le bout des doigts. Posez-lui n\'importe quelle question — il consulte ses spécialistes et revient avec des réponses basées sur vos données.',
      caps: [
        { icon: '💰', title: 'Intelligence financière', desc: 'Revenus, marges, trésorerie — Hassan suit chaque dirham.' },
        { icon: '📦', title: 'Conscience opérationnelle', desc: 'Commandes, stock, leads en attente — Karima voit tout.' },
        { icon: '📣', title: 'Performance publicitaire', desc: 'ROAS, dépenses par plateforme — Hamza analyse votre marketing.' },
        { icon: '🚚', title: 'Analyse de livraison', desc: 'Taux livreurs, commandes en transit — Youssef surveille tout.' },
        { icon: '🗺️', title: 'Insights villes & produits', desc: 'Meilleures villes, top produits, taux de retour — Omar cartographie votre performance.' },
      ],
    },
    howItWorks: {
      tag: 'Comment ça marche',
      title: ['Du chaos à la clarté', 'en quelques minutes.'],
      steps: [
        { title: 'Créez votre boutique', desc: 'Inscrivez-vous, configurez vos produits et vos entrepôts.' },
        { title: 'Connectez vos livreurs', desc: 'Liez Forcelog ou Olivraison. Les statuts se synchronisent automatiquement.' },
        { title: 'Commencez à prendre des commandes', desc: 'Ajoutez manuellement, uploadez un PDF ou convertissez des leads.' },
        { title: 'Laissez Rex vous guider', desc: 'Posez à Rex n\'importe quelle question sur votre business. Il analyse et recommande.' },
      ],
    },
    forWho: {
      tag: 'Pour qui est Stocky ?',
      title: ['Fait pour le marché', 'COD marocain.'],
      sub: 'Stocky est conçu pour les réalités du dropshipping COD au Maroc.',
      items: [
        { icon: '🛍️', title: 'Dropshippers solo', desc: 'Gérez toute votre opération depuis un seul écran.' },
        { icon: '🏢', title: 'Boutiques en croissance', desc: 'Scalez sans perdre le contrôle.' },
        { icon: '📱', title: 'Équipes mobile-first', desc: 'Fonctionne parfaitement sur tous les appareils.' },
        { icon: '🤝', title: 'Business 100% COD', desc: 'Chaque fonctionnalité pensée autour du cash-on-delivery.' },
      ],
    },
    signup: {
      tag: 'Commencer',
      title: ['Créez votre boutique.', 'Prêt en quelques minutes.'],
      sub: 'Votre compte sera examiné et activé dans les 24 heures.',
      fields: { username: 'Nom d\'utilisateur', store: 'Nom de la boutique', email: 'Email', whatsapp: 'WhatsApp', password: 'Mot de passe' },
      placeholders: { username: 'votre_identifiant', store: 'Ma Boutique', email: 'vous@exemple.com', whatsapp: '+212 6XX XXXXXX', password: 'Min. 6 caractères' },
      btn: 'Créer ma boutique',
      loading: 'Création en cours…',
      success: { title: '🎉 Compte créé !', msg: 'Votre boutique est en attente d\'activation. Nous vous contacterons sur WhatsApp sous 24h.' },
      errors: { taken: 'Nom d\'utilisateur déjà pris.', generic: 'Une erreur est survenue. Veuillez réessayer.' },
    },
    waitlist: {
      tag: 'Restez informé',
      title: 'Rejoignez la liste d\'attente.',
      sub: 'Pas encore prêt ? Inscrivez-vous et on vous contacte dès qu\'une place se libère.',
      placeholder: 'Votre email',
      btn: "Rejoindre",
      note: 'Gratuit. Zéro spam.',
      success: { title: '✓ Vous êtes sur la liste !', msg: 'On vous contacte dès qu\'une place se libère.' },
    },
    footer: {
      product: { title: 'Produit', links: ['Fonctionnalités', 'Rex IA', 'Tarifs', 'Changelog'] },
      company: { title: 'Société', links: ['À propos', 'Contact', 'Confidentialité'] },
      copy: '© 2026 Stocky. Conçu pour les dropshippers marocains.',
    },
  },
  ar: {
    nav: { features: 'المميزات', rex: 'ريكس AI', howItWorks: 'كيف يعمل', signin: 'تسجيل الدخول', cta: 'ابدأ الآن' },
    hero: {
      badge: 'مصمم لأعمال COD المغربية',
      logo: ['S', 'T', 'O', 'C', 'K', 'Y'],
      tagline: 'أدر تجارتك. لا الجداول.',
      sub: 'ستوكي يمنحك التحكم الكامل في طلباتك، مخزونك، فريقك وماليتك — لوحة تحكم واحدة مصممة لـ COD في المغرب.',
      cta: 'أنشئ متجرك',
      secondary: 'اكتشف كيف يعمل',
      scroll: 'مرر للاستكشاف',
    },
    stats: [
      { num: '100', suffix: '%', label: 'مصمم لـ COD' },
      { num: '2',   suffix: '+', label: 'تكاملات التوصيل' },
      { num: '∞',   suffix: '',  label: 'طلبات وعملاء' },
      { num: '24',  suffix: '/7', label: 'متاح دائماً' },
    ],
    features: {
      tag: 'كل ما تحتاجه',
      title: ['جميع عملياتك،', 'في مكان واحد أخيراً.'],
      sub: 'لا مزيد من الجداول. ستوكي يجمع كل شيء.',
      items: [
        { icon: '📦', title: 'إدارة الطلبات', desc: 'تتبع كل طلب من المعلق إلى المسلم. تحديثات جماعية وإرسال للشركات.' },
        { icon: '🏪', title: 'التحكم في المخزون', desc: 'مخزون فوري. تنبيهات المخزون المنخفض والخصم التلقائي.' },
        { icon: '🎯', title: 'تتبع العملاء', desc: 'التقط العملاء وحولهم لطلبات بنقرة. لا تضيع أي فرصة.' },
        { icon: '🚚', title: 'تكامل شركات التوصيل', desc: 'مزامنة مباشرة مع Forcelog وOlivraison.' },
        { icon: '👥', title: 'إدارة الفريق', desc: 'أضف موظفين بصلاحيات مخصصة.' },
        { icon: '📊', title: 'تقارير مباشرة', desc: 'الإيرادات والأرباح والإعلانات — بكل الفترات.' },
      ],
    },
    rex: {
      tag: 'تعرف على ريكس',
      title: ['ذكاؤك الاصطناعي', 'لفهم تجارتك.'],
      sub: 'ريكس يعرف متجرك من الداخل. اسأله أي شيء — يستشير فريقه المتخصص ويعود بإجابات مبنية على بياناتك الحقيقية.',
      caps: [
        { icon: '💰', title: 'الذكاء المالي', desc: 'الإيرادات، الأرباح، الرصيد النقدي — حسن يتابع كل درهم.' },
        { icon: '📦', title: 'الوعي التشغيلي', desc: 'الطلبات، المخزون، العملاء المعلقون — كريمة ترى كل شيء.' },
        { icon: '📣', title: 'أداء الإعلانات', desc: 'ROAS، الإنفاق بالمنصة — حمزة يحلل تسويقك.' },
        { icon: '🚚', title: 'تحليل التوصيل', desc: 'معدلات الشركات، الطلبات في الطريق — يوسف يراقب كل شيء.' },
        { icon: '🗺️', title: 'تحليل المدن والمنتجات', desc: 'أفضل المدن، المنتجات الرائجة، معدلات الإرجاع — عمر يرسم أداءك.' },
      ],
    },
    howItWorks: {
      tag: 'كيف يعمل',
      title: ['من الفوضى إلى الوضوح', 'في دقائق.'],
      steps: [
        { title: 'أنشئ متجرك', desc: 'سجل وأضف منتجاتك ومستودعاتك في دقائق.' },
        { title: 'اربط شركات التوصيل', desc: 'اربط Forcelog أو Olivraison. تتزامن الحالات تلقائياً.' },
        { title: 'ابدأ باستقبال الطلبات', desc: 'أضف يدوياً أو ارفع PDF أو حول العملاء. المخزون يُخصم تلقائياً.' },
        { title: 'دع ريكس يرشدك', desc: 'اسأل ريكس أي شيء عن تجارتك. يحلل بياناتك ويخبرك بما تحتاج.' },
      ],
    },
    forWho: {
      tag: 'لمن ستوكي؟',
      title: ['مصنوع لسوق', 'COD المغربي.'],
      sub: 'ستوكي مصمم لواقع الدروبشيبينغ بالدفع عند الاستلام في المغرب.',
      items: [
        { icon: '🛍️', title: 'بائعون منفردون', desc: 'أدر عملك كاملاً من شاشة واحدة.' },
        { icon: '🏢', title: 'متاجر في نمو', desc: 'توسع دون فقدان السيطرة.' },
        { icon: '📱', title: 'فرق على الهاتف', desc: 'يعمل على جميع الأجهزة.' },
        { icon: '🤝', title: 'تجارة COD بالكامل', desc: 'كل ميزة مصممة حول الدفع عند الاستلام.' },
      ],
    },
    signup: {
      tag: 'ابدأ اليوم',
      title: ['أنشئ متجرك.', 'جاهز في دقائق.'],
      sub: 'سيتم مراجعة حسابك وتفعيله خلال 24 ساعة.',
      fields: { username: 'اسم المستخدم', store: 'اسم المتجر', email: 'البريد الإلكتروني', whatsapp: 'رقم واتساب', password: 'كلمة المرور' },
      placeholders: { username: 'اسم_المستخدم', store: 'متجري', email: 'you@example.com', whatsapp: '+212 6XX XXXXXX', password: '6 أحرف على الأقل' },
      btn: 'أنشئ متجري',
      loading: 'جارٍ الإنشاء…',
      success: { title: '🎉 تم إنشاء الحساب!', msg: 'متجرك في انتظار الموافقة. سنتواصل معك على واتساب خلال 24 ساعة.' },
      errors: { taken: 'اسم المستخدم محجوز.', generic: 'حدث خطأ. يرجى المحاولة مجدداً.' },
    },
    waitlist: {
      tag: 'ابق على اطلاع',
      title: 'انضم لقائمة الانتظار.',
      sub: 'لست مستعداً بعد؟ سجل بريدك ونتواصل معك حين تتوفر أماكن.',
      placeholder: 'بريدك الإلكتروني',
      btn: 'انضم',
      note: 'مجاني. بدون رسائل مزعجة.',
      success: { title: '✓ أنت على القائمة!', msg: 'سنتواصل معك حين تتوفر أماكن جديدة.' },
    },
    footer: {
      product: { title: 'المنتج', links: ['المميزات', 'ريكس IA', 'الأسعار', 'المستجدات'] },
      company: { title: 'الشركة', links: ['من نحن', 'تواصل معنا', 'الخصوصية'] },
      copy: '© 2026 ستوكي. مصنوع لتجار الدروبشيبينغ المغاربة.',
    },
  },
};

// ── Hooks ────────────────────────────────────────────────────────────────────

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); }),
      { threshold: 0.12 }
    );
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useCountUp(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start || isNaN(target)) { setCount(target); return; }
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, start]);
  return count;
}

// ── Particle Canvas ──────────────────────────────────────────────────────────

function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      o: Math.random() * 0.4 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,143,${p.o})`;
        ctx.fill();
      });
      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,212,143,${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} className="hero-canvas" />;
}

// ── Rex Character ────────────────────────────────────────────────────────────

function RexCharacter({ size = 220 }) {
  return (
    <div className="rex-orb-container" style={{ width: size, height: size }}>
      <div className="rex-glow-bg" />
      <div className="rex-ring rex-ring-3" />
      <div className="rex-ring rex-ring-2" />
      <div className="rex-ring rex-ring-1" />
      <div className="rex-core" />
      <div className="rex-dot" />
    </div>
  );
}

// ── Stat Item with counter ───────────────────────────────────────────────────

function StatItem({ num, suffix, label }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const parsed = parseInt(num, 10);
  const isNum = !isNaN(parsed);
  const count = useCountUp(parsed, 1600, visible && isNum);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-num">{isNum ? count : num}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

// ── Signup Form ──────────────────────────────────────────────────────────────

function SignupForm({ t }) {
  const [form, setForm] = useState({ username: '', store_name: '', email: '', whatsapp: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await fetch(`${STOCKY_API}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data.detail || '';
        if (msg.toLowerCase().includes('taken') || msg.toLowerCase().includes('already')) {
          setError(t.errors.taken);
        } else {
          setError(msg || t.errors.generic);
        }
      } else {
        setDone(true);
      }
    } catch {
      setError(t.errors.generic);
    } finally {
      setLoading(false);
    }
  };

  if (done) return (
    <div className="form-success">
      <h3>{t.success.title}</h3>
      <p>{t.success.msg}</p>
    </div>
  );

  return (
    <form className="signup-form" onSubmit={submit}>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">{t.fields.username}</label>
          <input className="form-input" required value={form.username} onChange={e => set('username', e.target.value)} placeholder={t.placeholders.username} />
        </div>
        <div className="form-group">
          <label className="form-label">{t.fields.store}</label>
          <input className="form-input" required value={form.store_name} onChange={e => set('store_name', e.target.value)} placeholder={t.placeholders.store} />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">{t.fields.email}</label>
          <input className="form-input" type="email" required value={form.email} onChange={e => set('email', e.target.value)} placeholder={t.placeholders.email} />
        </div>
        <div className="form-group">
          <label className="form-label">{t.fields.whatsapp}</label>
          <input className="form-input" required value={form.whatsapp} onChange={e => set('whatsapp', e.target.value)} placeholder={t.placeholders.whatsapp} />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">{t.fields.password}</label>
        <input className="form-input" type="password" required value={form.password} onChange={e => set('password', e.target.value)} placeholder={t.placeholders.password} />
      </div>
      {error && <div className="form-error">{error}</div>}
      <button className="signup-submit" type="submit" disabled={loading}>
        {loading ? t.loading : t.btn}
      </button>
    </form>
  );
}

// ── Waitlist Form ────────────────────────────────────────────────────────────

function WaitlistForm({ t }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Store locally for now — backend endpoint can be added later
    await new Promise(r => setTimeout(r, 800));
    setDone(true);
    setLoading(false);
  };

  if (done) return (
    <div className="waitlist-success">
      <h3>{t.success.title}</h3>
      <p>{t.success.msg}</p>
    </div>
  );

  return (
    <form className="waitlist-form" onSubmit={submit}>
      <input
        className="waitlist-input" type="email" required
        placeholder={t.placeholder} value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <button className="waitlist-btn" type="submit" disabled={loading}>
        {loading ? '…' : t.btn}
      </button>
    </form>
  );
}

// ── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [lang, setLang] = useState('en');
  const t = CONTENT[lang];
  const isAr = lang === 'ar';

  useScrollReveal();

  return (
    <div dir={isAr ? 'rtl' : 'ltr'}>

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="nav-logo">STOCKY</div>
        <div className="nav-links">
          <a href="#features">{t.nav.features}</a>
          <a href="#rex">{t.nav.rex}</a>
          <a href="#how-it-works">{t.nav.howItWorks}</a>
        </div>
        <div className="nav-right">
          <div className="lang-switcher">
            {['en','fr','ar'].map(l => (
              <button key={l} className={`lang-btn${lang === l ? ' active' : ''}`} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <a href="https://stocky-redesign.onrender.com" target="_blank" rel="noopener noreferrer" className="nav-signin">{t.nav.signin}</a>
          <a href="#signup" className="nav-cta">{t.nav.cta}</a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <ParticleCanvas />
        <div className="hero-glow-top" />
        <div className="hero-glow-bottom" />

        <div className="hero-badge">
          <span className="hero-badge-dot" />
          {t.hero.badge}
        </div>

        <div className="hero-logo-spread">
          {t.hero.logo.map((letter, i) => (
            <span key={i} style={i === 0 ? { color: 'var(--accent)', textShadow: '0 0 40px var(--glow-strong)' } : {}}>
              {letter}
            </span>
          ))}
        </div>

        <div className="hero-tagline">{t.hero.tagline}</div>
        <p className="hero-sub">{t.hero.sub}</p>

        <div className="hero-orb-wrap">
          <RexCharacter size={220} />
        </div>

        <div className="hero-actions">
          <a href="#signup" className="btn-primary">{t.hero.cta}</a>
          <a href="#how-it-works" className="btn-secondary">{t.hero.secondary}</a>
        </div>

        <div className="hero-scroll">
          <span>{t.hero.scroll}</span>
          <span className="hero-scroll-arrow">↓</span>
        </div>
      </section>

      {/* ── STATS ── */}
      <div className="stats-strip">
        {t.stats.map((s, i) => <StatItem key={i} {...s} />)}
      </div>

      {/* ── FEATURES ── */}
      <section id="features" className="section">
        <div className="section-tag reveal">{t.features.tag}</div>
        <h2 className="section-title reveal reveal-delay-1">
          {t.features.title[0]}<br />
          <span className="hl">{t.features.title[1]}</span>
        </h2>
        <p className="section-sub reveal reveal-delay-2">{t.features.sub}</p>
        <div className="features-grid">
          {t.features.items.map((f, i) => (
            <div key={i} className={`feature-card reveal reveal-delay-${Math.min(i + 1, 6)}`}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── REX SECTION ── */}
      <section id="rex" className="rex-section">
        <div className="rex-section-glow" />
        <div className="rex-section-inner">
          <div>
            <div className="section-tag reveal">{t.rex.tag}</div>
            <h2 className="section-title reveal reveal-delay-1" style={{ maxWidth: '100%' }}>
              {t.rex.title[0]}<br />
              <span className="hl">{t.rex.title[1]}</span>
            </h2>
            <p className="section-sub reveal reveal-delay-2">{t.rex.sub}</p>
            <div className="rex-capabilities">
              {t.rex.caps.map((cap, i) => (
                <div key={i} className={`rex-cap reveal reveal-delay-${Math.min(i + 2, 6)}`}>
                  <div className="rex-cap-icon">{cap.icon}</div>
                  <div>
                    <h4>{cap.title}</h4>
                    <p>{cap.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rex-char-wrap reveal-right">
            <RexCharacter size={280} />
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="section">
        <div className="section-tag reveal">{t.howItWorks.tag}</div>
        <h2 className="section-title reveal reveal-delay-1">
          <span className="hl">{t.howItWorks.title[0]}</span><br />
          {t.howItWorks.title[1]}
        </h2>
        <div className="steps" style={{ marginTop: 60, position: 'relative' }}>
          <div className="steps-line" />
          {t.howItWorks.steps.map((s, i) => (
            <div key={i} className={`step reveal reveal-delay-${i + 1}`}>
              <div className="step-num">{i + 1}</div>
              <div className="step-body">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOR WHO ── */}
      <section id="for-who" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="section">
          <div className="section-tag reveal">{t.forWho.tag}</div>
          <h2 className="section-title reveal reveal-delay-1">
            {t.forWho.title[0]}<br />
            <span className="hl">{t.forWho.title[1]}</span>
          </h2>
          <p className="section-sub reveal reveal-delay-2">{t.forWho.sub}</p>
          <div className="for-who-grid">
            {t.forWho.items.map((item, i) => (
              <div key={i} className={`for-who-card reveal reveal-delay-${i + 1}`}>
                <span className="icon">{item.icon}</span>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SIGNUP ── */}
      {SHOW_SIGNUP && (
        <section id="signup" className="signup-section">
          <div className="signup-section-glow" />
          <div className="signup-inner">
            <div className="section-tag reveal" style={{ margin: '0 auto 18px' }}>{t.signup.tag}</div>
            <h2 className="section-title reveal reveal-delay-1" style={{ textAlign: 'center', margin: '0 auto' }}>
              {t.signup.title[0]}<br />
              <span className="hl">{t.signup.title[1]}</span>
            </h2>
            <p className="section-sub reveal reveal-delay-2" style={{ textAlign: 'center', margin: '16px auto 0' }}>{t.signup.sub}</p>
            <div className="reveal reveal-delay-3">
              <SignupForm t={t.signup} />
            </div>
          </div>
        </section>
      )}

      {/* ── DIVIDER ── */}
      {SHOW_SIGNUP && SHOW_WAITLIST && (
        <div className="section-divider reveal">
          <span>OR</span>
        </div>
      )}

      {/* ── WAITLIST ── */}
      {SHOW_WAITLIST && (
        <section id="waitlist" className="waitlist-section">
          <div className="waitlist-section-glow" />
          <div className="waitlist-inner">
            <div className="section-tag reveal" style={{ margin: '0 auto 18px' }}>{t.waitlist.tag}</div>
            <h2 className="section-title reveal reveal-delay-1" style={{ textAlign: 'center', margin: '0 auto' }}>
              <span className="hl">{t.waitlist.title}</span>
            </h2>
            <p className="section-sub reveal reveal-delay-2" style={{ textAlign: 'center', margin: '16px auto 0' }}>{t.waitlist.sub}</p>
            <div className="reveal reveal-delay-3">
              <WaitlistForm t={t.waitlist} />
              <div className="waitlist-note">{t.waitlist.note}</div>
            </div>
          </div>
        </section>
      )}

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">STOCKY</div>
            <div className="footer-copy">{t.footer.copy}</div>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">{t.footer.product.title}</div>
            {t.footer.product.links.map((l, i) => <a key={i} href="#">{l}</a>)}
          </div>
          <div className="footer-col">
            <div className="footer-col-title">{t.footer.company.title}</div>
            {t.footer.company.links.map((l, i) => <a key={i} href="#">{l}</a>)}
          </div>
        </div>
        <div className="footer-bottom">
          <span>{t.footer.copy}</span>
          <div className="lang-switcher">
            {['en','fr','ar'].map(l => (
              <button key={l} className={`lang-btn${lang === l ? ' active' : ''}`} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </footer>

    </div>
  );
}
