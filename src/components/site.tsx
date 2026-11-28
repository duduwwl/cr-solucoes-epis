'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, Settings, X } from 'lucide-react';
import { InView } from '@/components/ui/in-view';
import { AnimatedGroup } from '@/components/ui/animated-group';
import { SlidingNumber } from '@/components/ui/sliding-number';
import { TransitionPanel } from '@/components/ui/transition-panel';
import { LetterSwapLink } from '@/components/fancy/letter-swap-link';
import Faq from '@/components/faq';
import { categories, categoryBySlug, productBySlug, products, relatedProducts, type Product } from '@/data/catalog';
import { defaultLandingSettings, type LandingSettings } from '@/data/landing';
import { SITE, assetPath, businessMessage, catalogImage, generalMessage, img, logo, productMessage, whatsappLink } from '@/lib/site';

/* ───────────── Base ───────────── */

function Brand() {
  return (
    <Link href="/" className="brand brand-premium" aria-label="CR Soluções em EPIs, página inicial">
      <img className="brand-logo-original" src={logo.src} width={logo.width} height={logo.height} alt="CR Soluções em EPIs" />
    </Link>
  );
}

const NAV = [
  { href: '/produtos/', label: 'Produtos' },
  { href: '/empresas/', label: 'Para empresas' },
  { href: '/sobre/', label: 'Sobre a CR' },
  { href: '/contato/', label: 'Contato' },
];

function isActive(pathname: string, href: string) {
  const clean = pathname.replace(/\/$/, '') || '/';
  const target = href.replace(/\/$/, '') || '/';
  if (target === '/produtos') return clean.startsWith('/produtos') || clean.startsWith('/categorias');
  return clean === target;
}

export function Header() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const d = y - last.current;
      if (y < 140) setHidden(false);
      else if (d > 8) setHidden(true);
      else if (d < -8) setHidden(false);
      last.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`header header-premium ${hidden && !open ? 'is-hidden' : ''}`}>
      <div className="wrap nav nav-premium">
        <Brand />
        <nav className="navlinks navlinks-premium" aria-label="Navegação principal">
          {NAV.slice(0, 3).map((item) => (
            <span key={item.href} className={isActive(pathname, item.href) ? 'nav-item is-active' : ''}>
              <LetterSwapLink href={item.href}>{item.label}</LetterSwapLink>
            </span>
          ))}
        </nav>
        <div className="navright navright-premium">
          <a className="nav-phone" href={SITE.phoneHref}>
            {SITE.phoneDisplay}
          </a>
          <button
            type="button"
            className={`mobile-menu ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobileNav"
          >
            {open ? 'Fechar' : 'Menu'}
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobileNav"
            className="mobile-nav mobile-nav-premium show"
            aria-label="Navegação no celular"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isActive(pathname, item.href) ? 'page' : undefined}>
                {item.label}
              </Link>
            ))}
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer footer-premium">
      <div className="wrap">
        <div className="footer-callout">
          <div>
            <span>ATENDIMENTO COMERCIAL · LAVRAS/MG</span>
            <h2>Proteção certa começa com uma conversa direta.</h2>
          </div>
          <a className="footer-callout-link" href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer">
            Falar no WhatsApp
          </a>
        </div>
        <div className="footer-main">
          <div className="footer-identity">
            <Brand />
            <p>Equipamentos de proteção para profissionais, equipes e empresas em Lavras e em todo o Brasil, com orientação antes da compra e retirada disponível na loja.</p>
            <Link href="/admin/" className="footer-admin-link">
              <Settings size={16} aria-hidden="true" />
              Área da gerência
            </Link>
          </div>
          <div className="footer-column">
            <h4>Catálogo</h4>
            <Link href="/produtos/">Todos os produtos</Link>
            {categories.slice(0, 4).map((c) => (
              <Link key={c.slug} href={`/categorias/${c.slug}/`}>
                {c.name}
              </Link>
            ))}
          </div>
          <div className="footer-column">
            <h4>Atendimento</h4>
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
            <a href={whatsappLink(businessMessage)} target="_blank" rel="noreferrer">
              Compras para empresas
            </a>
            <Link href="/contato/">Fale com a equipe</Link>
            <span>
              {SITE.street}
              <br />
              {SITE.district} · {SITE.city}/{SITE.state}
            </span>
          </div>
          <div className="footer-column">
            <h4>Institucional</h4>
            <Link href="/sobre/">Sobre a CR</Link>
            <Link href="/privacidade/">Privacidade</Link>
            <Link href="/termos/">Termos de uso</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CR Soluções em EPIs · Lavras, MG</span>
          <span>Orçamentos e disponibilidade confirmados pela equipe.</span>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar() {
  const pathname = usePathname() || '/';
  return (
    <nav className="mobile-bar" aria-label="Atalhos">
      <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>
        Início
      </Link>
      <Link href="/produtos/" aria-current={isActive(pathname, '/produtos/') ? 'page' : undefined}>
        Produtos
      </Link>
      <Link href="/empresas/" aria-current={isActive(pathname, '/empresas/') ? 'page' : undefined}>
        Empresas
      </Link>
      <a href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer">WhatsApp</a>
    </nav>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <div id="conteudo">{children}</div>
      <Footer />
      <MobileBar />
    </>
  );
}

/* ───────────── Produtos ───────────── */

export function ProductImage({ name, alt, sizes, eager, priority = eager, className = '' }: { name: string; alt: string; sizes: string; eager?: boolean; priority?: boolean; className?: string }) {
  if (name.startsWith('/') || name.startsWith('https://')) {
    return <img className={`is-photo ${className}`} src={name.startsWith('/') ? assetPath(name) : name} sizes={sizes} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" />;
  }
  const pic = img(name);
  return (
    <img
      className={`${pic.cutout ? 'is-cutout' : 'is-photo'} ${className}`}
      src={pic.src}
      srcSet={pic.srcSet}
      sizes={sizes}
      width={pic.width}
      height={pic.height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}

export function CatalogCard({ p }: { p: Product }) {
  const cat = categoryBySlug(p.category);
  const productWhatsApp = whatsappLink(productMessage(p.name));
  const detailHref = `/produtos/${p.slug}/`;
  return (
    <article className="product-card">
      <Link href={detailHref} className="product-image" aria-label={`Ver detalhes de ${p.name}`}>
        <span className="product-tag">{cat?.name}</span>
        <ProductImage name={catalogImage(p.images[0])} alt={p.name} sizes="(min-width: 1060px) 24vw, (min-width: 560px) 45vw, 92vw" />
      </Link>
      <div className="product-info">
        <div className="product-meta">{p.brand}</div>
        <h3>
          <Link href={detailHref}>{p.name}</Link>
        </h3>
        <p className="product-description">{p.description}</p>
        <div className="product-bottom">
          <a href={productWhatsApp} target="_blank" rel="noreferrer" className="product-wa">
            Orçar no WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

export function CatalogGrid({ items }: { items: Product[] }) {
  return (
    <AnimatedGroup preset="blur-slide" className="product-grid">
      {items.map((p) => (
        <CatalogCard key={p.slug} p={p} />
      ))}
    </AnimatedGroup>
  );
}

/* ───────────── Início ───────────── */

const heroItems = ['bota-gogowear-caramelo', 'capacete-de-protecao', 'luva-latex-neoprene-laranja', 'bota-pvc-branca', 'cinto-paraquedista', 'protetor-concha-capacete', 'extintor-incendio']
  .map((slug) => productBySlug(slug)!)
  .filter(Boolean);

function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % heroItems.length), 2000);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <div
      className="hero-carousel hero-stage"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Seleção de produtos CR"
    >
      {heroItems.map((item, index) => (
        <a
          href={whatsappLink(productMessage(item.name))}
          target="_blank"
          rel="noreferrer"
          className={`hero-slide ${index === active ? 'active' : ''}`}
          key={item.slug}
          aria-hidden={index !== active}
          tabIndex={index === active ? 0 : -1}
        >
          <ProductImage name={catalogImage(item.images[0])} alt={item.name} sizes="(min-width: 820px) 50vw, 92vw" eager priority />
          <div className="hero-slide-copy">
            <span>{categoryBySlug(item.category)?.name}</span>
            <strong>{item.name}</strong>
            <em>Ver detalhes</em>
          </div>
        </a>
      ))}
      <div className="hero-carousel-controls">
        <div className="hero-progress">
          {heroItems.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              aria-label={`Mostrar ${item.name}`}
              aria-pressed={index === active}
              className={index === active ? 'active' : ''}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const reveal = { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0 } };
const revealTransition = { duration: 0.65, ease: [0.23, 1, 0.32, 1] as const };

function Categories({ landing }: { landing: LandingSettings }) {
  return (
    <section className="section categories-section" aria-labelledby="categorias-titulo">
      <div className="wrap">
        <InView once viewOptions={{ margin: '0px 0px -12% 0px' }} variants={reveal} transition={revealTransition} className="section-head">
          <div>
            <div className="eyebrow orange">{landing.categoriesEyebrow}</div>
            <h2 id="categorias-titulo">{landing.categoriesTitle}</h2>
          </div>
          <p className="section-intro">{categories.length} linhas e mais de {Math.floor(products.length / 10) * 10} produtos. {landing.categoriesDescription}</p>
        </InView>
        <AnimatedGroup preset="blur-slide" className="category-grid">
          {categories.map((c) => {
            const count = products.filter((p) => p.category === c.slug).length;
            return (
              <Link key={c.slug} href={`/categorias/${c.slug}/`} className="category-card">
                <span className="category-index">
                  {count} {count === 1 ? 'modelo' : 'modelos'}
                </span>
                <h3>{c.name}</h3>
                <span className="category-picture" aria-hidden>
                  <ProductImage name={c.image} alt="" sizes="160px" />
                </span>
              </Link>
            );
          })}
        </AnimatedGroup>
      </div>
    </section>
  );
}

export function HomePage() {
  const featured = products.filter((p) => p.featured);
  const [landing, setLanding] = useState<LandingSettings>(defaultLandingSettings);
  useEffect(() => {
    fetch('/api/site-settings').then((response) => response.ok ? response.json() : null).then((body) => body?.settings && setLanding(body.settings)).catch(() => undefined);
  }, []);
  return (
    <PageShell>
      <main style={{ '--orange': landing.primaryColor, '--paper': landing.pageColor, '--ink': landing.inkColor, '--surface': landing.surfaceColor } as React.CSSProperties}>
        <section className="hero hero-premium">
          <div className="wrap hero-grid">
            <div className="hero-copy hero-ticket">
              <p className="hero-ticket-kicker">{landing.heroKicker}</p>
              <h1>{landing.heroTitle}</h1>
              <p className="hero-sub">
                {landing.heroDescription}
              </p>
              <div className="hero-actions">
                <Link className="pill hot" href="/produtos/">
                  {landing.heroPrimaryCta}
                </Link>
                <a className="hero-secondary" href={whatsappLink(businessMessage)} target="_blank" rel="noreferrer">
                  {landing.heroSecondaryCta}
                </a>
              </div>
              <div className="hero-assurance">
                <span>{landing.assuranceOne}</span>
                <span>{landing.assuranceTwo}</span>
                <span>{landing.assuranceThree}</span>
              </div>
            </div>
            <HeroCarousel />
          </div>
        </section>

        <Categories landing={landing} />

        <section className="section products-section" aria-labelledby="destaques-titulo">
          <div className="wrap">
            <InView once viewOptions={{ margin: '0px 0px -12% 0px' }} variants={reveal} transition={revealTransition} className="section-head">
              <div>
                <div className="eyebrow orange">{landing.featuredEyebrow}</div>
                <h2 id="destaques-titulo">{landing.featuredTitle}</h2>
              </div>
              <Link href="/produtos/" className="pill">
                {landing.featuredCta}
              </Link>
            </InView>
            <CatalogGrid items={featured} />
          </div>
        </section>

        <section className="strip" aria-labelledby="empresas-titulo">
          <div className="wrap strip-grid">
            <InView once variants={reveal} transition={revealTransition}>
              <div className="eyebrow">{landing.businessEyebrow}</div>
              <h2 id="empresas-titulo">{landing.businessTitle}</h2>
            </InView>
            <ul className="strip-list">
              <li>Lista por colaborador, com numeração e tamanhos</li>
              <li>Orientação na escolha de cada EPI</li>
              <li>Condição comercial para quantidade</li>
              <li>Retirada em Lavras ou envio para todo o Brasil</li>
            </ul>
            <a href={whatsappLink(businessMessage)} target="_blank" rel="noreferrer" className="pill">
              {landing.businessCta}
            </a>
          </div>
        </section>

        <section className="section" aria-labelledby="porque-titulo">
          <div className="wrap story-grid">
            <InView once variants={reveal} transition={revealTransition} className="story-copy">
              <div className="eyebrow orange">{landing.storyEyebrow}</div>
              <h2 id="porque-titulo">{landing.storyTitle}</h2>
              <p>
                {landing.storyDescription} {SITE.street}.
              </p>
              <Link href="/sobre/" className="textlink">
                Conheça a CR
              </Link>
            </InView>
            <AnimatedGroup preset="slide" className="proof-list">
              <div className="proof">
                <i />
                <div>
                  <h3>Entrega nacional</h3>
                  <p>Envio para qualquer estado, com prazo combinado no orçamento.</p>
                </div>
              </div>
              <div className="proof">
                <i />
                <div>
                  <h3>Retirada em Lavras</h3>
                  <p>Confirme a disponibilidade e retire o pedido separado na loja.</p>
                </div>
              </div>
              <div className="proof">
                <i />
                <div>
                  <h3>Lista de orçamento</h3>
                  <p>Junte vários itens com quantidades e tamanhos e envie em uma única mensagem.</p>
                </div>
              </div>
              <div className="proof">
                <i />
                <div>
                  <h3>CA confirmado</h3>
                  <p>O número do CA e a ficha técnica de cada item são informados junto com o orçamento.</p>
                </div>
              </div>
            </AnimatedGroup>
          </div>
        </section>

        <section className="section faq" aria-labelledby="faq-titulo">
          <div className="wrap faq-grid">
            <InView once variants={reveal} transition={revealTransition}>
              <div className="eyebrow orange">{landing.faqEyebrow}</div>
              <h2 id="faq-titulo">{landing.faqTitle}</h2>
              <p className="section-intro">{landing.faqDescription}</p>
            </InView>
            <Faq />
          </div>
        </section>

        <section className="section location-section" aria-labelledby="localizacao-titulo">
          <div className="wrap location-grid">
            <div>
              <div className="eyebrow orange">{landing.locationEyebrow}</div>
              <h2 id="localizacao-titulo">{landing.locationTitle}</h2>
              <address>
                {SITE.street}
                <br />
                {SITE.district} · {SITE.city}/{SITE.state}
              </address>
              <p className="section-intro">{landing.locationDescription}</p>
              <a className="pill hot" href={SITE.mapsUrl} target="_blank" rel="noreferrer">
                {landing.locationCta}
              </a>
            </div>
            <iframe
              className="location-map"
              title="Mapa da CR Soluções em EPIs em Lavras"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Rua%20Chagas%20D%C3%B3ria%20812%2C%20Lavras%2C%20MG&z=17&output=embed"
            />
          </div>
        </section>
      </main>
    </PageShell>
  );
}

/* ───────────── Catálogo ───────────── */

type Sort = 'destaques' | 'az' | 'za';
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export function ProductsPage({ category }: { category?: string }) {
  const fixed = Boolean(category);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState(category || 'todos');
  const [sort, setSort] = useState<Sort>('destaques');
  const [databaseProducts, setDatabaseProducts] = useState<Product[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/produtos').then((r) => r.ok ? r.json() : null).then((body) => {
      if (active && Array.isArray(body?.products)) setDatabaseProducts(body.products);
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const source = databaseProducts.length ? databaseProducts : products;
  const filtered = useMemo(() => {
    const query = norm(q.trim());
    const list = source.filter((p) => {
      const matchesCategory = cat === 'todos' || p.category === cat;
      const haystack = norm(`${p.name} ${p.brand} ${p.description} ${p.features.join(' ')}`);
      return matchesCategory && (!query || haystack.includes(query));
    });
    return list.sort((a, b) => {
      if (sort === 'az') return a.name.localeCompare(b.name, 'pt-BR');
      if (sort === 'za') return b.name.localeCompare(a.name, 'pt-BR');
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.name.localeCompare(b.name, 'pt-BR');
    });
  }, [source, q, cat, sort]);

  const current = category ? categoryBySlug(category) : undefined;
  return (
    <PageShell>
      <main className="wrap catalog-page">
        <nav className="breadcrumb" aria-label="Você está em">
          <Link href="/">Início</Link>
          <span aria-hidden>/</span>
          <Link href="/produtos/">Produtos</Link>
          {current && <><span aria-hidden>/</span><span>{current.name}</span></>}
        </nav>
        <div className="page-hero catalog-hero">
          <div className="eyebrow orange">CATÁLOGO CR · {source.length} EQUIPAMENTOS</div>
          <h1>{current?.name ?? 'Equipamentos para o seu trabalho.'}</h1>
          <p>{current?.description ?? 'Encontre o EPI por linha, atividade ou nome. A equipe confirma modelo, CA, tamanho e disponibilidade no orçamento.'}</p>
        </div>
        <div className="catalog-tools">
          <label className="search-box">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Buscar equipamento</span>
            <input ref={searchRef} className="search-input" type="search" placeholder="Buscar por nome, marca ou atividade" value={q} onChange={(e) => setQ(e.target.value)} />
            {q && <button type="button" className="search-clear" aria-label="Limpar busca" onClick={() => setQ('')}><X size={16} /></button>}
          </label>
          <label>
            <span className="sr-only">Ordenar produtos</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="destaques">Em destaque</option>
              <option value="az">Nome: A–Z</option>
              <option value="za">Nome: Z–A</option>
            </select>
          </label>
        </div>
        {!fixed && (
          <div className="catalog-categories" aria-label="Filtrar por linha">
            <button type="button" className={cat === 'todos' ? 'active' : ''} onClick={() => setCat('todos')}>Todos</button>
            {categories.map((c) => <button key={c.slug} type="button" className={cat === c.slug ? 'active' : ''} onClick={() => setCat(c.slug)}>{c.name}</button>)}
          </div>
        )}
        <p className="catalog-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'equipamento encontrado' : 'equipamentos encontrados'}</p>
        {filtered.length ? <CatalogGrid items={filtered} /> : (
          <div className="empty-state">
            <h2>Nenhum item com esses filtros.</h2>
            <p>Tente outro nome ou fale com a equipe para localizar um equipamento específico.</p>
            <button type="button" className="pill" onClick={() => { setQ(''); setCat('todos'); }}>Limpar filtros</button>
          </div>
        )}
      </main>
    </PageShell>
  );
}

/* ───────────── Detalhe ───────────── */

export function ProductDetail({ slug }: { slug: string }) {
  const [databaseProduct, setDatabaseProduct] = useState<Product | null>(null);
  const [shot, setShot] = useState(0);
  useEffect(() => {
    fetch('/api/produtos').then((r) => r.ok ? r.json() : null).then((body) => {
      const found = body?.products?.find((item: Product) => item.slug === slug);
      if (found) setDatabaseProduct(found);
    }).catch(() => undefined);
  }, [slug]);
  const p = databaseProduct ?? productBySlug(slug);
  if (!p) return (
    <PageShell>
      <main className="wrap page-hero">
        <h1>Produto não encontrado.</h1>
        <Link href="/produtos/" className="pill">Voltar ao catálogo</Link>
      </main>
    </PageShell>
  );
  const cat = categoryBySlug(p.category);
  const message = whatsappLink(productMessage(p.name));

  return (
    <PageShell>
      <main>
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Você está em">
            <Link href="/">Início</Link>
            <span aria-hidden>/</span>
            <Link href="/produtos/">Produtos</Link>
            <span aria-hidden>/</span>
            <Link href={`/categorias/${p.category}/`}>{cat?.name}</Link>
          </nav>
        </div>
        <div className="wrap detail-grid">
          <div>
            <TransitionPanel
              activeIndex={shot}
              className="detail-image"
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              variants={{
                enter: { opacity: 0, scale: 0.985, filter: 'blur(4px)' },
                center: { opacity: 1, scale: 1, filter: 'blur(0px)' },
                exit: { opacity: 0, scale: 1.01, filter: 'blur(4px)' },
              }}
            >
              {p.images.map((name, i) => (
                <ProductImage key={name} name={catalogImage(name)} alt={i === 0 ? p.name : `${p.name}: imagem de referência da linha`} sizes="(min-width: 820px) 55vw, 100vw" eager={i === 0} />
              ))}
            </TransitionPanel>
            {p.images.length > 1 && (
              <div className="detail-thumbs" role="group" aria-label="Escolher imagem">
                {p.images.map((name, i) => (
                  <button key={name} type="button" className={i === shot ? 'active' : ''} aria-pressed={i === shot} aria-label={`Ver imagem ${i + 1} de ${p.images.length}`} onClick={() => setShot(i)}>
                    <ProductImage name={catalogImage(name)} alt="" sizes="88px" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="detail-copy">
            <div className="eyebrow orange">{cat?.name} / CR</div>
            <h1>{p.name}</h1>
            <div className="product-meta">{p.brand}</div>
            <p>{p.description}</p>
            <ul className="feature-list">
              {p.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <div className="notice">Confirme com a equipe o número do CA, materiais, medidas, disponibilidade e condições comerciais antes de fechar o pedido.</div>
            <div className="detail-actions">
              <a className="pill hot" href={message} target="_blank" rel="noreferrer">Solicitar orçamento no WhatsApp</a>
            </div>
            <p><Link href="/produtos/" className="textlink">Voltar para produtos</Link></p>
          </div>
        </div>
        <section className="section products-section related" aria-labelledby="relacionados-titulo">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow orange">PARA COMPLETAR O PEDIDO</div>
                <h2 id="relacionados-titulo">Itens relacionados.</h2>
              </div>
              <Link href="/produtos/" className="textlink">Ver catálogo completo</Link>
            </div>
            <CatalogGrid items={relatedProducts(p)} />
          </div>
        </section>
      </main>
    </PageShell>
  );
}

/* ───────────── Institucional ───────────── */

export function ContentPage({ kind }: { kind: 'empresas' | 'sobre' | 'contato' | 'privacidade' | 'termos' }) {
  const pages = {
    empresas: { eyebrow: 'CR PARA EMPRESAS', title: 'A lista da equipe vira um orçamento organizado.', text: 'Envie os cargos, atividades, quantidades e tamanhos. A CR ajuda a escolher os equipamentos e responde com disponibilidade, CA e condição comercial.' },
    sobre: { eyebrow: 'SOBRE A CR', title: 'Atendimento próximo para comprar proteção com clareza.', text: `A CR Soluções em EPIs atende profissionais e empresas em Lavras/MG e envia para todo o Brasil. A loja fica na ${SITE.street}, no Centro.` },
    contato: { eyebrow: 'FALE COM A CR', title: 'Conte o que a sua atividade exige.', text: 'Chame no WhatsApp ou telefone. Se preferir, visite a loja em Lavras para confirmar modelos, tamanhos e disponibilidade.' },
    privacidade: { eyebrow: 'PRIVACIDADE', title: 'Seus dados, com finalidade clara.', text: 'As informações enviadas nos formulários e no WhatsApp são usadas para atendimento, orçamento e acompanhamento do pedido. Não vendemos dados pessoais.' },
    termos: { eyebrow: 'TERMOS DE USO', title: 'Informação para uma compra segura.', text: 'Fotos são ilustrativas. Disponibilidade, modelo, Certificado de Aprovação, tamanhos, prazos e valores são confirmados no orçamento antes da compra.' },
  }[kind];
  return (
    <PageShell>
      <main className="wrap content-page">
        <div className="page-hero">
          <div className="eyebrow orange">{pages.eyebrow}</div>
          <h1>{pages.title}</h1>
          <p>{pages.text}</p>
        </div>
        <div className="content-grid">
          <section>
            <h2>{kind === 'empresas' ? 'Como montar o pedido' : kind === 'contato' ? 'Canais de atendimento' : 'Informação antes da compra'}</h2>
            <p>{kind === 'empresas' ? 'Separe a quantidade por colaborador, numeração de calçado, tamanho de vestimenta e uma descrição da atividade. Com isso, a equipe consegue orientar os modelos adequados.' : 'A escolha do EPI depende da atividade e dos riscos envolvidos. Confirme a ficha técnica e o CA com a equipe antes de finalizar o pedido.'}</p>
          </section>
          <aside className="contact-card">
            <h3>Orçamento direto</h3>
            <a className="pill hot full" href={whatsappLink(kind === 'empresas' ? businessMessage : generalMessage)} target="_blank" rel="noreferrer">Chamar no WhatsApp</a>
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
            <span>{SITE.street} · {SITE.city}/{SITE.state}</span>
          </aside>
        </div>
      </main>
    </PageShell>
  );
}

/* ───────────── Gerência ───────────── */

type AdminProduct = Product & { active?: boolean };
const emptyProduct: AdminProduct = { slug: '', name: '', category: 'calcados', brand: 'Linha CR', images: ['w-gogowear-caramelo'], description: '', features: [], featured: false, active: true };

export function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [items, setItems] = useState<AdminProduct[]>([]);
  const [form, setForm] = useState<AdminProduct>(emptyProduct);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = () => fetch('/api/admin/products').then((r) => r.json()).then((body) => setItems(body.products ?? [])).catch(() => setError('Não foi possível carregar os produtos.'));
  useEffect(() => {
    fetch('/api/admin/session').then((r) => {
      setAuthenticated(r.ok);
      if (r.ok) void load();
    }).finally(() => setChecking(false));
  }, []);

  const login = async (event: React.FormEvent) => {
    event.preventDefault(); setSaving(true); setError('');
    const response = await fetch('/api/admin/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) });
    if (response.ok) { setAuthenticated(true); setPassword(''); await load(); } else setError('Senha não autorizada.');
    setSaving(false);
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault(); setSaving(true); setError('');
    const isNew = !items.some((item) => item.slug === form.slug);
    const response = await fetch(isNew ? '/api/admin/products' : `/api/admin/products/${form.slug}`, { method: isNew ? 'POST' : 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    if (response.ok) { setForm(emptyProduct); await load(); } else setError('Não foi possível salvar. Confira os campos e tente novamente.');
    setSaving(false);
  };

  const upload = async (file: File) => {
    setUploading(true); setError('');
    const body = new FormData(); body.append('file', file);
    const response = await fetch('/api/admin/uploads', { method: 'POST', body });
    const result = await response.json();
    if (response.ok && result.path) setForm((current) => ({ ...current, images: [result.path] }));
    else setError(result.error ?? 'Não foi possível enviar a imagem.');
    setUploading(false);
  };

  if (checking) return <PageShell><main className="wrap admin-page"><p>Verificando acesso…</p></main></PageShell>;
  if (!authenticated) return (
    <PageShell><main className="wrap admin-page"><div className="eyebrow orange">ÁREA RESTRITA</div><h1>Gerência do catálogo.</h1><form className="admin-login" onSubmit={login}><label>Senha da gerência<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></label><button className="pill hot" disabled={saving}>Entrar</button></form>{error && <p role="alert">{error}</p>}</main></PageShell>
  );

  return (
    <PageShell>
      <main className="wrap admin-page">
        <div className="eyebrow orange">GERÊNCIA CR</div>
        <h1>Produtos e destaques.</h1>
        <div className="admin-grid">
          <form className="admin-form" onSubmit={save}>
            <h2>{items.some((item) => item.slug === form.slug) ? 'Editar produto' : 'Novo produto'}</h2>
            <label>Nome<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
            <label>Identificador (slug)<input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required pattern="[a-z0-9-]+" /></label>
            <label>Linha<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Product['category'] })}>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>
            <label>Marca<input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} required /></label>
            <label>Descrição<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></label>
            <label>Características (uma por linha)<textarea value={form.features.join('\n')} onChange={(e) => setForm({ ...form, features: e.target.value.split('\n').filter(Boolean) })} /></label>
            <label className="admin-check"><input type="checkbox" checked={Boolean(form.featured)} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />Mostrar nos destaques</label>
            <label className="admin-check"><input type="checkbox" checked={form.active !== false} onChange={(e) => setForm({ ...form, active: e.target.checked })} />Produto ativo</label>
            <label>Foto do produto<input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} disabled={uploading} /></label>
            {form.imagePath && <div className="admin-image-preview"><img src={form.imagePath} alt="Prévia da foto do produto" /><span>{uploading ? 'Enviando...' : 'Envie outra foto para substituir esta.'}</span></div>}
            <div className="admin-actions"><button className="pill hot" disabled={saving || uploading}>{saving ? 'Salvando…' : 'Salvar produto'}</button><button type="button" className="pill" onClick={() => setForm(emptyProduct)}>Limpar</button></div>
            {error && <p role="alert">{error}</p>}
          </form>
          <div className="admin-list">
            <h2>{items.length} produtos cadastrados</h2>
            {items.map((item) => <article key={item.slug}><div><strong>{item.name}</strong><span>{item.slug}{item.featured ? ' · destaque' : ''}{item.active === false ? ' · inativo' : ''}</span></div><div className="admin-row-actions"><button type="button" onClick={() => setForm(item)}>Editar</button><button type="button" onClick={async () => { if (!confirm(`Excluir ${item.name}?`)) return; await fetch(`/api/admin/products/${item.slug}`, { method: 'DELETE' }); await load(); }}>Excluir</button></div></article>)}
          </div>
        </div>
      </main>
    </PageShell>
  );
}
