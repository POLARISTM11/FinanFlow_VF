import { useMemo, useState, type ReactNode } from "react";

type View =
  | "dashboard"
  | "movements"
  | "budget"
  | "goals"
  | "stats"
  | "education"
  | "profile";

type IconName =
  | "home"
  | "swap"
  | "wallet"
  | "target"
  | "chart"
  | "book"
  | "user"
  | "plus"
  | "search"
  | "bell"
  | "chevron"
  | "arrowUp"
  | "arrowDown"
  | "calendar"
  | "close"
  | "check"
  | "more";

const icons: Record<IconName, ReactNode> = {
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
  swap: <><path d="M7 7h11l-3-3m3 3-3 3M17 17H6l3 3m-3-3 3-3" /></>,
  wallet: <><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H19v16H6.5A2.5 2.5 0 0 1 4 17.5z" /><path d="M4 7h15M15 12h6v5h-6a2.5 2.5 0 0 1 0-5Z" /></>,
  target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2" /></>,
  chart: <><path d="M4 19V9m6 10V5m6 14v-7m5 7H2" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5z" /><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5z" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  arrowUp: <><path d="m18 15-6-6-6 6" /><path d="M12 9v11" /></>,
  arrowDown: <><path d="m6 9 6 6 6-6" /><path d="M12 4v11" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  check: <path d="m5 12 4 4L19 6" />,
  more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      {icons[name]}
    </svg>
  );
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="logo">
      <div className="logo-mark"><span /><span /><span /></div>
      {!compact && <div className="logo-word">FINAN<span>FLOW</span></div>}
    </div>
  );
}

function Button({
  children,
  variant = "primary",
  icon,
  onClick,
  className = "",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: IconName;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button className={`button button-${variant} ${className}`} onClick={onClick}>
      {icon && <Icon name={icon} size={18} />}
      {children}
    </button>
  );
}

const navItems: { view: View; label: string; icon: IconName }[] = [
  { view: "dashboard", label: "Inicio", icon: "home" },
  { view: "movements", label: "Movimientos", icon: "swap" },
  { view: "budget", label: "Presupuestos", icon: "wallet" },
  { view: "goals", label: "Metas de ahorro", icon: "target" },
  { view: "stats", label: "Estadísticas", icon: "chart" },
  { view: "education", label: "Educación", icon: "book" },
];

const transactions = [
  { title: "Supermercado Wong", category: "Alimentación", date: "Hoy, 10:24 a. m.", amount: -86.4, icon: "🛒" },
  { title: "Pago freelance", category: "Ingresos", date: "Ayer, 4:12 p. m.", amount: 850, icon: "↓" },
  { title: "Uber", category: "Transporte", date: "Ayer, 8:45 a. m.", amount: -18.5, icon: "⌁" },
  { title: "Netflix", category: "Entretenimiento", date: "12 jun, 9:00 a. m.", amount: -44.9, icon: "▶" },
  { title: "Café y desayuno", category: "Alimentación", date: "11 jun, 8:16 a. m.", amount: -19.8, icon: "☕" },
];

const categories = [
  { label: "Alimentación", amount: "S/. 680", percent: 78, color: "blue" },
  { label: "Transporte", amount: "S/. 340", percent: 52, color: "cyan" },
  { label: "Hogar", amount: "S/. 510", percent: 64, color: "navy" },
  { label: "Entretenimiento", amount: "S/. 182", percent: 36, color: "violet" },
];

function Sidebar({ view, setView }: { view: View; setView: (view: View) => void }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo"><Logo /></div>
      <nav className="sidebar-nav" aria-label="Navegación principal">
        <div className="nav-label">MENÚ PRINCIPAL</div>
        {navItems.map((item) => (
          <button
            className={`nav-item ${view === item.view ? "active" : ""}`}
            key={item.view}
            onClick={() => setView(item.view)}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </button>
        ))}
        <div className="nav-label nav-label-account">CUENTA</div>
        <button className={`nav-item ${view === "profile" ? "active" : ""}`} onClick={() => setView("profile")}>
          <Icon name="user" /><span>Mi perfil</span>
        </button>
      </nav>
      <div className="sidebar-help">
        <div className="help-icon">?</div>
        <strong>¿Necesitas ayuda?</strong>
        <span>Revisa nuestros recursos para mejorar tus finanzas.</span>
        <button onClick={() => setView("education")}>Ver recursos <Icon name="chevron" size={15} /></button>
      </div>
      <div className="user-mini">
        <div className="avatar">LV</div>
        <div><strong>Lucía Vargas</strong><span>lucia@email.com</span></div>
        <Icon name="more" />
      </div>
    </aside>
  );
}

function Header({ title }: { title: string }) {
  return (
    <header className="topbar">
      <div className="mobile-logo"><Logo /></div>
      <div className="breadcrumbs"><span>FinanFlow</span><Icon name="chevron" size={14} /><strong>{title}</strong></div>
      <div className="top-actions">
        <button className="icon-button" aria-label="Notificaciones"><Icon name="bell" /><i /></button>
        <div className="header-profile"><div className="avatar">LV</div><div><strong>Lucía</strong><span>Cuenta personal</span></div><span>⌄</span></div>
      </div>
    </header>
  );
}

function MetricCard({ label, amount, detail, trend, icon, tone }: { label: string; amount: string; detail: string; trend?: string; icon: IconName; tone: string }) {
  return (
    <div className="card metric-card">
      <div className={`metric-icon ${tone}`}><Icon name={icon} /></div>
      <div className="metric-copy"><span>{label}</span><strong>{amount}</strong><small className={trend ? "positive" : ""}>{trend && <Icon name="arrowUp" size={13} />}{detail}</small></div>
    </div>
  );
}

function Progress({ value, tone = "blue" }: { value: number; tone?: string }) {
  return <div className="progress"><span className={tone} style={{ width: `${value}%` }} /></div>;
}

function TransactionList({ limit }: { limit?: number }) {
  return (
    <div className="transaction-list">
      {transactions.slice(0, limit).map((tx) => (
        <div className="transaction" key={tx.title}>
          <div className="transaction-icon">{tx.icon}</div>
          <div className="transaction-main"><strong>{tx.title}</strong><span>{tx.category} · {tx.date}</span></div>
          <strong className={tx.amount > 0 ? "income" : "expense"}>{tx.amount > 0 ? "+" : "−"} S/. {Math.abs(tx.amount).toFixed(2)}</strong>
          <button className="transaction-more" aria-label={`Opciones para ${tx.title}`}><Icon name="more" /></button>
        </div>
      ))}
    </div>
  );
}

function Dashboard({ openModal, goTo }: { openModal: () => void; goTo: (view: View) => void }) {
  return (
    <>
      <section className="page-intro">
        <div><span className="eyebrow">MI RESUMEN</span><h1>Buenos días, Lucía</h1><p>Así se ven tus finanzas hoy, 14 de junio.</p></div>
        <Button icon="plus" onClick={openModal}>Registrar movimiento</Button>
      </section>

      <div className="metrics">
        <MetricCard label="Saldo disponible" amount="S/. 2,840.50" detail="Actualizado hoy" icon="wallet" tone="blue-bg" />
        <MetricCard label="Ingresos del mes" amount="S/. 5,200.00" detail="8.4% vs. mes anterior" trend="up" icon="arrowDown" tone="green-bg" />
        <MetricCard label="Gastos del mes" amount="S/. 2,359.50" detail="45% de tus ingresos" icon="arrowUp" tone="red-bg" />
        <MetricCard label="Ahorro del mes" amount="S/. 640.00" detail="12% de tus ingresos" trend="up" icon="target" tone="purple-bg" />
      </div>

      <div className="insight">
        <div className="insight-icon">✦</div>
        <div><strong>Un dato para ti</strong><span>Esta semana gastaste <b>12% más en alimentación</b> que la semana pasada.</span></div>
        <button onClick={() => goTo("stats")}>Ver detalle <Icon name="chevron" size={16} /></button>
      </div>

      <div className="dashboard-grid">
        <section className="card budget-panel">
          <div className="section-head"><div><span>Presupuesto mensual</span><strong>Junio 2025</strong></div><button onClick={() => goTo("budget")}>Ver presupuesto <Icon name="chevron" size={16} /></button></div>
          <div className="budget-total"><div><span>Has usado</span><strong>S/. 2,359.50</strong></div><div className="align-right"><span>de S/. 3,800.00</span><strong>62%</strong></div></div>
          <Progress value={62} />
          <div className="budget-legend"><span><i className="used" />Utilizado <b>S/. 2,359.50</b></span><span><i className="available" />Disponible <b>S/. 1,440.50</b></span></div>
          <div className="daily-limit"><span className="calendar-box"><Icon name="calendar" /></span><div><strong>Hoy puedes gastar hasta S/. 65.00</strong><span>sin superar tu presupuesto mensual</span></div></div>
        </section>

        <section className="card category-panel">
          <div className="section-head"><div><span>Gastos por categoría</span><strong>Este mes</strong></div><button onClick={() => goTo("stats")}>Ver todo <Icon name="chevron" size={16} /></button></div>
          <div className="donut-wrap">
            <div className="donut"><div><strong>S/. 2,359</strong><span>Total gastado</span></div></div>
            <div className="donut-legend">
              {categories.map((cat) => <span key={cat.label}><i className={cat.color} />{cat.label}<b>{cat.amount}</b></span>)}
            </div>
          </div>
        </section>
      </div>

      <div className="dashboard-grid lower-grid">
        <section className="card movements-panel">
          <div className="section-head"><div><span>Movimientos recientes</span><strong>Últimas transacciones</strong></div><button onClick={() => goTo("movements")}>Ver todos <Icon name="chevron" size={16} /></button></div>
          <TransactionList limit={4} />
        </section>
        <section className="card goal-panel">
          <div className="section-head"><div><span>Mi meta de ahorro</span><strong>Viaje a Cusco</strong></div><button onClick={() => goTo("goals")}><Icon name="more" /></button></div>
          <div className="goal-illustration">✈</div>
          <div className="goal-values"><strong>S/. 1,850</strong><span>de S/. 3,000</span><b>62%</b></div>
          <Progress value={62} tone="cyan" />
          <div className="goal-footer"><span>Te faltan <b>S/. 1,150</b></span><span>Meta: 30 ago 2025</span></div>
        </section>
      </div>
    </>
  );
}

function Movements({ openModal }: { openModal: () => void }) {
  return (
    <>
      <section className="page-intro"><div><span className="eyebrow">TU ACTIVIDAD</span><h1>Movimientos</h1><p>Consulta y organiza todos tus ingresos y gastos.</p></div><Button icon="plus" onClick={openModal}>Registrar movimiento</Button></section>
      <div className="card toolbar">
        <label className="search-field"><Icon name="search" /><input placeholder="Buscar movimiento" /></label>
        <select aria-label="Tipo de movimiento"><option>Todos los tipos</option><option>Ingresos</option><option>Gastos</option></select>
        <select aria-label="Categoría"><option>Todas las categorías</option><option>Alimentación</option><option>Transporte</option></select>
        <Button variant="secondary" icon="calendar">Junio 2025</Button>
      </div>
      <section className="card table-card">
        <div className="table-summary"><span>5 movimientos</span><div><span>Ingresos <b className="income">S/. 850.00</b></span><span>Gastos <b className="expense">S/. 169.60</b></span></div></div>
        <TransactionList />
      </section>
    </>
  );
}

function Budget({ configureLimit }: { configureLimit: () => void }) {
  return (
    <>
      <section className="page-intro"><div><span className="eyebrow">PLAN DEL MES</span><h1>Presupuesto</h1><p>Define límites claros y toma mejores decisiones.</p></div><Button variant="secondary" onClick={configureLimit}>Configurar límite</Button></section>
      <div className="budget-hero card">
        <div><span>Presupuesto de junio</span><strong>S/. 3,800.00</strong><p>Te quedan S/. 1,440.50 para los próximos 16 días.</p></div>
        <div className="budget-ring"><strong>62%</strong><span>utilizado</span></div>
      </div>
      <div className="daily-banner"><Icon name="calendar" /><div><strong>Tu límite de hoy es S/. 65.00</strong><span>Hasta ahora llevas S/. 24.50. Aún puedes gastar S/. 40.50 hoy.</span></div><Button variant="secondary" onClick={configureLimit}>Cambiar</Button></div>
      <section className="card categories-card">
        <div className="section-head"><div><span>Presupuestos por categoría</span><strong>4 categorías activas</strong></div><Button variant="ghost" icon="plus">Agregar categoría</Button></div>
        <div className="category-budget-list">
          {categories.map((cat) => (
            <div className="category-budget" key={cat.label}>
              <div className={`category-symbol ${cat.color}`}>{cat.label[0]}</div>
              <div className="category-info"><div><strong>{cat.label}</strong><span>{cat.amount} de S/. {cat.label === "Alimentación" ? "870" : cat.label === "Hogar" ? "800" : cat.label === "Transporte" ? "650" : "500"}</span></div><Progress value={cat.percent} tone={cat.color} /></div>
              <b>{cat.percent}%</b>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Goals({ createGoal }: { createGoal: () => void }) {
  const goals = [
    { icon: "✈", title: "Viaje a Cusco", saved: "S/. 1,850", total: "S/. 3,000", value: 62, date: "30 ago 2025" },
    { icon: "⌂", title: "Fondo de emergencia", saved: "S/. 2,400", total: "S/. 6,000", value: 40, date: "31 dic 2025" },
    { icon: "⌘", title: "Nueva laptop", saved: "S/. 920", total: "S/. 4,500", value: 20, date: "15 mar 2026" },
  ];
  return (
    <>
      <section className="page-intro"><div><span className="eyebrow">CRECE MAÑANA</span><h1>Metas de ahorro</h1><p>Convierte tus planes en objetivos alcanzables.</p></div><Button icon="plus" onClick={createGoal}>Crear meta</Button></section>
      <div className="goals-summary card"><div><span>Ahorro total</span><strong>S/. 5,170.00</strong></div><div><span>Metas activas</span><strong>3</strong></div><div><span>Aporte este mes</span><strong>S/. 640.00</strong></div></div>
      <div className="goals-grid">
        {goals.map((goal) => <section className="card goal-card" key={goal.title}><div className="goal-card-top"><div className="goal-illustration small">{goal.icon}</div><button><Icon name="more" /></button></div><span>MI META</span><h2>{goal.title}</h2><div className="goal-values"><strong>{goal.saved}</strong><span>de {goal.total}</span><b>{goal.value}%</b></div><Progress value={goal.value} tone="cyan" /><div className="goal-footer"><span>Fecha objetivo</span><strong>{goal.date}</strong></div><Button variant="secondary">Agregar ahorro</Button></section>)}
      </div>
    </>
  );
}

function Stats() {
  const bars = [42, 54, 47, 66, 58, 74];
  return (
    <>
      <section className="page-intro"><div><span className="eyebrow">ENTIENDE TUS HÁBITOS</span><h1>Estadísticas</h1><p>Una vista clara para tomar mejores decisiones.</p></div><Button variant="secondary" icon="calendar">Últimos 6 meses</Button></section>
      <div className="stats-grid">
        <section className="card chart-card wide"><div className="section-head"><div><span>Ingresos vs. gastos</span><strong>Evolución mensual</strong></div><div className="chart-legend"><span><i className="income-dot" />Ingresos</span><span><i className="expense-dot" />Gastos</span></div></div><div className="bar-chart">{bars.map((bar, index) => <div className="bar-group" key={index}><div className="bars"><i style={{ height: `${bar + 14}%` }} /><i style={{ height: `${bar}%` }} /></div><span>{["Ene", "Feb", "Mar", "Abr", "May", "Jun"][index]}</span></div>)}</div></section>
        <section className="card chart-card"><div className="section-head"><div><span>Distribución</span><strong>Gastos por categoría</strong></div></div><div className="donut large"><div><strong>45%</strong><span>Alimentación</span></div></div><div className="compact-legend">{categories.map((cat) => <span key={cat.label}><i className={cat.color} />{cat.label}<b>{cat.amount}</b></span>)}</div></section>
      </div>
      <div className="stats-insights"><div className="card"><span>Promedio mensual de gastos</span><strong>S/. 2,214.30</strong><small>− 4.2% en los últimos 3 meses</small></div><div className="card"><span>Tasa de ahorro</span><strong>12.3%</strong><small>Meta recomendada: 20%</small></div><div className="card"><span>Categoría con mayor gasto</span><strong>Alimentación</strong><small>S/. 680.00 este mes</small></div></div>
    </>
  );
}

function ArticleDetail({ back }: { back: () => void }) {
  return (
    <article className="article-detail">
      <button className="back-link" onClick={back}>← Volver a educación financiera</button>
      <span className="eyebrow">PRESUPUESTO · 8 MIN DE LECTURA</span>
      <h1>Cómo organizar tus gastos sin complicarte</h1>
      <p className="article-lead">No necesitas ser especialista ni usar fórmulas difíciles. Solo necesitas una vista clara de lo que entra, lo que sale y lo que quieres lograr.</p>
      <div className="article-cover"><Icon name="chart" size={46} /><span>Controla hoy,<br />crece mañana.</span></div>
      <div className="article-body">
        <h2>Empieza por conocer tu dinero</h2>
        <p>Anota tus ingresos del mes y registra tus gastos cotidianos. Incluye también los montos pequeños: un café o una compra rápida pueden acumularse sin que lo notes.</p>
        <div className="article-tip"><strong>Consejo FinanFlow</strong><span>Registra cada movimiento apenas ocurra. Te tomará pocos segundos y tendrás información más precisa.</span></div>
        <h2>Separa lo necesario de lo opcional</h2>
        <p>Agrupa tus gastos en categorías simples como alimentación, transporte, hogar y entretenimiento. Así podrás reconocer rápidamente dónde tienes espacio para ajustar.</p>
        <h2>Define un límite posible</h2>
        <p>Elige un monto mensual que se adapte a tu realidad. FinanFlow calculará cuánto puedes gastar cada día sin superar ese límite.</p>
      </div>
    </article>
  );
}

function Education() {
  const [reading, setReading] = useState(false);
  const articles = [
    ["PRESUPUESTO", "Cómo organizar tus gastos sin complicarte", "Una guía simple para saber a dónde va tu dinero y tomar el control.", "8 min"],
    ["HÁBITOS", "¿Qué son los gastos hormiga?", "Aprende a reconocer esos pequeños gastos que afectan tu presupuesto.", "5 min"],
    ["PLANIFICACIÓN", "Cómo crear un presupuesto que sí funciona", "Un método realista que puedes adaptar a tu estilo de vida.", "10 min"],
    ["AHORRO", "Cómo empezar a ahorrar desde hoy", "Pasos pequeños y sostenibles para construir tu tranquilidad financiera.", "7 min"],
  ];
  if (reading) return <ArticleDetail back={() => setReading(false)} />;
  return (
    <>
      <section className="page-intro"><div><span className="eyebrow">APRENDE CON FINANFLOW</span><h1>Educación financiera</h1><p>Contenido simple para mejorar tu relación con el dinero.</p></div></section>
      <section className="featured-article"><div><span>ARTÍCULO DESTACADO</span><h2>La regla 50/30/20: distribuye mejor tus ingresos</h2><p>Descubre una forma sencilla de dividir tu dinero entre necesidades, gustos y ahorro.</p><Button variant="secondary" onClick={() => setReading(true)}>Leer artículo <Icon name="chevron" size={16} /></Button></div><div className="feature-graphic"><div>50</div><div>30</div><div>20</div></div></section>
      <div className="articles-grid">{articles.map((article, index) => <article className="card article-card" key={article[1]}><div className={`article-art art-${index + 1}`}><Icon name={index === 1 ? "search" : index === 3 ? "target" : "chart"} size={32} /></div><span>{article[0]}</span><h2>{article[1]}</h2><p>{article[2]}</p><footer><span>{article[3]} de lectura</span><button onClick={() => setReading(true)} aria-label={`Leer ${article[1]}`}><Icon name="chevron" /></button></footer></article>)}</div>
    </>
  );
}

function Profile({ onLogout }: { onLogout: () => void }) {
  return (
    <>
      <section className="page-intro"><div><span className="eyebrow">TU CUENTA</span><h1>Perfil y preferencias</h1><p>Administra tus datos y configura tu experiencia.</p></div></section>
      <div className="profile-layout">
        <aside className="card profile-tabs"><button className="active"><Icon name="user" />Datos personales</button><button><Icon name="wallet" />Preferencias</button><button><Icon name="bell" />Notificaciones</button><button><Icon name="target" />Seguridad</button></aside>
        <section className="card profile-form">
          <div className="profile-heading"><div className="avatar large">LV</div><div><h2>Lucía Vargas</h2><span>Miembro desde enero de 2025</span></div><Button variant="secondary">Cambiar foto</Button></div>
          <div className="form-grid"><label>Nombre completo<input defaultValue="Lucía Vargas" /></label><label>Correo electrónico<input defaultValue="lucia@email.com" /></label><label>Teléfono<input defaultValue="+51 987 654 321" /></label><label>Moneda<select defaultValue="PEN"><option value="PEN">Sol peruano (S/.)</option></select></label></div>
          <div className="form-actions"><Button variant="ghost" onClick={onLogout}>Cerrar sesión</Button><span className="form-spacer" /><Button variant="secondary">Cancelar</Button><Button>Guardar cambios</Button></div>
        </section>
      </div>
    </>
  );
}

type PublicPage = "landing" | "login" | "register" | "onboarding" | "article";

function PublicHeader({ goTo }: { goTo: (page: PublicPage) => void }) {
  return (
    <header className="public-header">
      <Logo />
      <nav>
        <button onClick={() => goTo("landing")}>Inicio</button>
        <button>Características</button>
        <button onClick={() => goTo("article")}>Educación financiera</button>
        <button>Nosotros</button>
      </nav>
      <div><Button variant="secondary" onClick={() => goTo("login")}>Iniciar sesión</Button><Button onClick={() => goTo("register")}>Crear cuenta</Button></div>
    </header>
  );
}

function Landing({ goTo }: { goTo: (page: PublicPage) => void }) {
  return (
    <div className="public-shell">
      <PublicHeader goTo={goTo} />
      <main>
        <section className="landing-hero">
          <div className="hero-copy">
            <span className="eyebrow">TUS FINANZAS, MÁS CLARAS</span>
            <h1>Controla tus finanzas<br />sin complicaciones.</h1>
            <p>Registra tus ingresos y gastos, controla tu presupuesto y alcanza tus metas de ahorro desde un solo lugar.</p>
            <div className="hero-actions"><Button onClick={() => goTo("register")}>Comenzar ahora <Icon name="chevron" size={17} /></Button><span>Es gratis. Sin tarjeta.</span></div>
            <div className="hero-proof"><div className="avatar-stack"><i>LV</i><i>MR</i><i>JA</i></div><span><b>+2,000 personas</b><br />ya organizan mejor su dinero</span></div>
          </div>
          <div className="hero-product">
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="hero-app-card">
              <div className="mini-app-head"><Logo compact /><span>Mi resumen</span><div className="avatar">LV</div></div>
              <div className="mini-balance"><span>Saldo disponible</span><strong>S/. 2,840.50</strong><small>+ 8.4% este mes</small></div>
              <div className="mini-chart"><i /><i /><i /><i /><i /><i /></div>
              <div className="mini-row"><span>Presupuesto mensual</span><b>62%</b></div><Progress value={62} />
            </div>
            <div className="floating-card floating-expense"><span><Icon name="arrowUp" size={16} /> Gastos del mes</span><strong>S/. 2,359.50</strong></div>
            <div className="floating-card floating-goal"><span><Icon name="target" size={16} /> Meta de ahorro</span><strong>62% completado</strong></div>
          </div>
        </section>
        <section className="benefits">
          <div className="landing-section-head"><span className="eyebrow">TODO EN UN SOLO LUGAR</span><h2>Menos cálculos. Más tranquilidad.</h2><p>Herramientas simples para ayudarte a tomar el control desde el primer día.</p></div>
          <div className="benefit-grid">
            {[
              ["swap", "Registra en segundos", "Añade ingresos y gastos rápidamente, sin hojas de cálculo."],
              ["wallet", "Controla tu presupuesto", "Conoce cuánto puedes gastar hoy sin exceder tus límites."],
              ["target", "Cumple tus metas", "Visualiza tu progreso y mantén la motivación para ahorrar."],
              ["chart", "Entiende tus hábitos", "Gráficos claros que te muestran dónde va tu dinero."],
            ].map((benefit) => <div className="benefit-card" key={benefit[1]}><span><Icon name={benefit[0] as IconName} /></span><h2>{benefit[1]}</h2><p>{benefit[2]}</p></div>)}
          </div>
        </section>
        <section className="landing-learning">
          <div><span className="eyebrow">APRENDE A TU RITMO</span><h2>Decisiones simples para cuidar tu dinero</h2><p>Consejos claros, sin palabras complicadas y pensados para tu día a día.</p></div>
          <button className="landing-article-card" onClick={() => goTo("article")}><span><Icon name="book" size={28} /></span><div><small>GUÍA PRÁCTICA · 8 MIN</small><strong>Cómo organizar tus gastos sin complicarte</strong><p>Conoce una forma fácil de ordenar lo que recibes y lo que gastas.</p></div><Icon name="chevron" /></button>
        </section>
      </main>
      <footer className="public-footer"><Logo /><span>Controla hoy, crece mañana.</span><small>© 2025 FinanFlow</small></footer>
    </div>
  );
}

function PublicArticle({ goTo }: { goTo: (page: PublicPage) => void }) {
  return <div className="public-shell"><PublicHeader goTo={goTo} /><main className="public-article"><ArticleDetail back={() => goTo("landing")} /></main><footer className="public-footer"><Logo /><span>Controla hoy, crece mañana.</span><small>© 2025 FinanFlow</small></footer></div>;
}

function AuthPage({ mode, goTo, enterApp }: { mode: "login" | "register"; goTo: (page: PublicPage) => void; enterApp: () => void }) {
  const register = mode === "register";
  return (
    <div className="auth-shell">
      <button className="auth-logo" onClick={() => goTo("landing")}><Logo /></button>
      <section className="auth-panel">
        <div className="auth-card">
          <span className="eyebrow">{register ? "EMPIEZA HOY" : "HOLA DE NUEVO"}</span>
          <h1>{register ? "Crea tu cuenta" : "Bienvenida a FinanFlow"}</h1>
          <p>{register ? "Organiza tu dinero y avanza hacia tus metas." : "Ingresa para continuar organizando tus finanzas."}</p>
          <div className="auth-form">
            {register && <label>Nombre completo<input placeholder="Escribe tu nombre" /></label>}
            <label>Correo electrónico<input type="email" placeholder="nombre@correo.com" /></label>
            <label>Contraseña<input type="password" placeholder="Mínimo 8 caracteres" /></label>
            {register && <label>Confirmar contraseña<input type="password" placeholder="Repite tu contraseña" /></label>}
            {!register && <button className="forgot">¿Olvidaste tu contraseña?</button>}
            {register && <label className="terms"><input type="checkbox" />Acepto los términos y la política de privacidad.</label>}
            <Button onClick={() => register ? goTo("onboarding") : enterApp()}>{register ? "Crear mi cuenta" : "Iniciar sesión"}</Button>
          </div>
          <div className="auth-switch">{register ? "¿Ya tienes una cuenta?" : "¿Aún no tienes una cuenta?"}<button onClick={() => goTo(register ? "login" : "register")}>{register ? "Inicia sesión" : "Créala gratis"}</button></div>
        </div>
      </section>
      <aside className="auth-aside"><div><Logo /><h2>Controla hoy,<br />crece mañana.</h2><p>Finanzas simples para decisiones más inteligentes.</p></div><div className="auth-quote">“Ahora sé cuánto puedo gastar sin preocuparme a fin de mes.”<span>— Lucía, usuaria de FinanFlow</span></div></aside>
    </div>
  );
}

function Onboarding({ enterApp }: { enterApp: () => void }) {
  const [step, setStep] = useState(1);
  const next = () => step < 3 ? setStep(step + 1) : enterApp();
  return (
    <div className="onboarding-shell">
      <Logo />
      <section className="onboarding-card card">
        <div className="stepper">{[1,2,3].map((item) => <i className={item <= step ? "active" : ""} key={item} />)}</div>
        <span className="eyebrow">PASO {step} DE 3</span>
        {step === 1 && <><h1>¿Cuál es tu ingreso mensual aproximado?</h1><p>Lo usaremos para ayudarte a crear un presupuesto realista.</p><label className="amount-field onboarding-amount"><span>Ingreso mensual</span><div><b>S/.</b><input inputMode="decimal" placeholder="0.00" /></div></label></>}
        {step === 2 && <><h1>¿En qué gastas con más frecuencia?</h1><p>Selecciona todas las categorías que quieras. Podrás cambiarlas luego.</p><div className="choice-grid">{["Alimentación","Transporte","Hogar","Educación","Entretenimiento","Salud"].map((item, index) => <button className={index < 3 ? "selected" : ""} key={item}><span>{item[0]}</span>{item}<Icon name="check" size={15} /></button>)}</div></>}
        {step === 3 && <><h1>¿Qué quieres lograr primero?</h1><p>Personalizaremos tu inicio según lo que más te importa.</p><div className="objective-list">{[["wallet","Controlar mis gastos"],["target","Empezar a ahorrar"],["chart","Organizar mis ingresos"],["calendar","Crear un presupuesto"]].map((item,index) => <button className={index === 0 ? "selected" : ""} key={item[1]}><span><Icon name={item[0] as IconName} /></span><b>{item[1]}</b><i /></button>)}</div></>}
        <div className="onboarding-actions">{step > 1 && <Button variant="secondary" onClick={() => setStep(step - 1)}>Atrás</Button>}<Button onClick={next}>{step === 3 ? "Ir a mi dashboard" : "Continuar"} <Icon name="chevron" size={16} /></Button></div>
      </section>
      <small>Podrás actualizar esta información desde tu perfil.</small>
    </div>
  );
}

function TransactionModal({ close, initialType = "expense" }: { close: () => void; initialType?: "expense" | "income" }) {
  const [type, setType] = useState<"expense" | "income">(initialType);
  const [saved, setSaved] = useState(false);
  if (saved) {
    return <div className="modal-backdrop"><div className="modal success-modal"><div className="success-check"><Icon name="check" size={30} /></div><h2>{type === "expense" ? "Gasto" : "Ingreso"} registrado</h2><p>Tu {type === "expense" ? "gasto" : "ingreso"} de <b>S/. 45.00</b> se guardó correctamente.</p><div className="confirmation-balance"><span>Saldo disponible actualizado</span><strong>{type === "expense" ? "S/. 2,795.50" : "S/. 2,885.50"}</strong></div><Button onClick={close}>Volver al inicio</Button></div></div>;
  }
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && close()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-head"><div><span>NUEVO MOVIMIENTO</span><h2 id="modal-title">Registrar movimiento</h2></div><button className="icon-button" onClick={close} aria-label="Cerrar"><Icon name="close" /></button></div>
        <div className="type-tabs"><button className={type === "expense" ? "active expense-tab" : ""} onClick={() => setType("expense")}><Icon name="arrowUp" />Gasto</button><button className={type === "income" ? "active income-tab" : ""} onClick={() => setType("income")}><Icon name="arrowDown" />Ingreso</button></div>
        <label className="amount-field"><span>Monto</span><div><b>S/.</b><input autoFocus inputMode="decimal" placeholder="0.00" /></div></label>
        <div className="form-grid modal-form"><label>Categoría<select><option>Selecciona una categoría</option><option>Alimentación</option><option>Transporte</option><option>Hogar</option></select></label><label>Fecha<input type="date" defaultValue="2025-06-14" /></label><label className="full">Descripción <small>(opcional)</small><input placeholder="Ej. Almuerzo con amigos" /></label></div>
        {type === "expense" && <label className="check-row"><input type="checkbox" /><span><b>Este gasto es recurrente</b><small>FinanFlow te ayudará a recordarlo cada mes.</small></span></label>}
        <div className="modal-actions"><Button variant="secondary" onClick={close}>Cancelar</Button><Button onClick={() => setSaved(true)}>Registrar {type === "expense" ? "gasto" : "ingreso"}</Button></div>
      </div>
    </div>
  );
}

function QuickAddModal({ close, select }: { close: () => void; select: (type: "expense" | "income") => void }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && close()}>
      <div className="quick-add modal" role="dialog" aria-modal="true" aria-labelledby="quick-add-title">
        <div className="modal-head"><div><span>REGISTRO RÁPIDO</span><h2 id="quick-add-title">¿Qué quieres registrar?</h2></div><button className="icon-button" onClick={close} aria-label="Cerrar"><Icon name="close" /></button></div>
        <p>Elige una opción. Solo te tomará unos segundos.</p>
        <div className="quick-add-options">
          <button onClick={() => select("expense")}><span className="quick-icon expense-choice"><Icon name="arrowUp" /></span><span><b>Registrar gasto</b><small>Comida, transporte, servicios y más</small></span><Icon name="chevron" /></button>
          <button onClick={() => select("income")}><span className="quick-icon income-choice"><Icon name="arrowDown" /></span><span><b>Registrar ingreso</b><small>Sueldo, pagos o dinero extra</small></span><Icon name="chevron" /></button>
        </div>
      </div>
    </div>
  );
}

function BudgetLimitModal({ close }: { close: () => void }) {
  const [saved, setSaved] = useState(false);
  return (
    <div className="modal-backdrop"><div className="modal compact-modal">
      {saved ? <><div className="success-check"><Icon name="check" size={28} /></div><h2>Límite actualizado</h2><p className="center-copy">Te avisaremos cuando estés cerca de alcanzar tu presupuesto.</p><Button onClick={close}>Entendido</Button></> : <>
        <div className="modal-head"><div><span>PRESUPUESTO</span><h2>Configurar límite mensual</h2></div><button className="icon-button" onClick={close} aria-label="Cerrar"><Icon name="close" /></button></div>
        <p className="modal-description">Define cuánto quieres gastar como máximo este mes.</p>
        <label className="amount-field"><span>Límite mensual</span><div><b>S/.</b><input defaultValue="3,800.00" inputMode="decimal" /></div></label>
        <div className="limit-preview"><Icon name="calendar" /><span>Tu límite diario recomendado será de <b>S/. 65.00</b>.</span></div>
        <div className="modal-actions"><Button variant="secondary" onClick={close}>Cancelar</Button><Button onClick={() => setSaved(true)}>Guardar límite</Button></div>
      </>}
    </div></div>
  );
}

function GoalModal({ close }: { close: () => void }) {
  const [saved, setSaved] = useState(false);
  return (
    <div className="modal-backdrop"><div className="modal">
      {saved ? <div className="success-modal-inline"><div className="success-check"><Icon name="check" size={28} /></div><h2>Meta creada</h2><p>Ya puedes comenzar a ahorrar para tu nuevo objetivo.</p><Button onClick={close}>Ver mis metas</Button></div> : <>
        <div className="modal-head"><div><span>NUEVO OBJETIVO</span><h2>Crear meta de ahorro</h2></div><button className="icon-button" onClick={close} aria-label="Cerrar"><Icon name="close" /></button></div>
        <div className="form-grid modal-form"><label className="full">Nombre de la meta<input placeholder="Ej. Viaje de vacaciones" /></label><label>Monto objetivo<input placeholder="S/. 0.00" /></label><label>Fecha objetivo<input type="date" /></label><label className="full">Ahorro inicial <small>(opcional)</small><input placeholder="S/. 0.00" /></label></div>
        <div className="modal-actions"><Button variant="secondary" onClick={close}>Cancelar</Button><Button onClick={() => setSaved(true)}>Crear meta</Button></div>
      </>}
    </div></div>
  );
}

function MobileNav({ view, setView, openQuickAdd }: { view: View; setView: (view: View) => void; openQuickAdd: () => void }) {
  const items: { view?: View; label: string; icon: IconName }[] = [
    { view: "dashboard", label: "Inicio", icon: "home" },
    { view: "movements", label: "Movimientos", icon: "swap" },
    { label: "Registrar", icon: "plus" },
    { view: "budget", label: "Presupuesto", icon: "wallet" },
    { view: "profile", label: "Perfil", icon: "user" },
  ];
  return <nav className="mobile-nav" aria-label="Navegación móvil">{items.map((item) => <button className={`${item.view === view ? "active" : ""} ${!item.view ? "add" : ""}`} key={item.label} onClick={() => item.view ? setView(item.view) : openQuickAdd()}><span><Icon name={item.icon} /></span><small>{item.label}</small></button>)}</nav>;
}

const titles: Record<View, string> = { dashboard: "Inicio", movements: "Movimientos", budget: "Presupuestos", goals: "Metas de ahorro", stats: "Estadísticas", education: "Educación", profile: "Mi perfil" };

export default function App() {
  const [view, setView] = useState<View>("dashboard");
  const [publicPage, setPublicPage] = useState<PublicPage | null>(null);
  const [overlay, setOverlay] = useState<"quick-add" | "expense" | "income" | "limit" | "goal" | null>(null);
  const content = useMemo(() => {
    if (view === "dashboard") return <Dashboard openModal={() => setOverlay("expense")} goTo={setView} />;
    if (view === "movements") return <Movements openModal={() => setOverlay("expense")} />;
    if (view === "budget") return <Budget configureLimit={() => setOverlay("limit")} />;
    if (view === "goals") return <Goals createGoal={() => setOverlay("goal")} />;
    if (view === "stats") return <Stats />;
    if (view === "education") return <Education />;
    return <Profile onLogout={() => setPublicPage("landing")} />;
  }, [view]);

  if (publicPage === "landing") return <Landing goTo={setPublicPage} />;
  if (publicPage === "article") return <PublicArticle goTo={setPublicPage} />;
  if (publicPage === "login" || publicPage === "register") return <AuthPage mode={publicPage} goTo={setPublicPage} enterApp={() => setPublicPage(null)} />;
  if (publicPage === "onboarding") return <Onboarding enterApp={() => setPublicPage(null)} />;

  return (
    <div className="app-shell">
      <Sidebar view={view} setView={setView} />
      <div className="app-main">
        <Header title={titles[view]} />
        <main className="page-content">{content}</main>
      </div>
      <MobileNav view={view} setView={setView} openQuickAdd={() => setOverlay("quick-add")} />
      {overlay === "quick-add" && <QuickAddModal close={() => setOverlay(null)} select={(type) => setOverlay(type)} />}
      {(overlay === "expense" || overlay === "income") && <TransactionModal initialType={overlay} close={() => { setOverlay(null); setView("dashboard"); }} />}
      {overlay === "limit" && <BudgetLimitModal close={() => setOverlay(null)} />}
      {overlay === "goal" && <GoalModal close={() => setOverlay(null)} />}
    </div>
  );
}
