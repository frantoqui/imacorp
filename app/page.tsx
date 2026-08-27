import Image from "next/image";
import { MobileNav } from "./components/MobileNav";
import { ClientCarousel } from "./components/ClientCarousel";
import { AnimatedCounter } from "./components/AnimatedCounter";
import { ScrollArrow, ScrollArrowDark } from "./components/ScrollArrow";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}


function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#inicio" className="flex items-center gap-2">
            <Image
              src="/images/logo.jpg"
              alt="IMACORP Logo"
              width={140}
              height={49}
              className="h-10 sm:h-12 w-auto"
              priority
            />
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            <a href="#inicio" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Inicio</a>
            <a href="#nosotros" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Nosotros</a>
            <a href="#servicios" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Servicios</a>
            <a href="#filosofia" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Filosofía</a>
            <a href="#alianzas" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Alianzas</a>
            <a href="#clientes" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Clientes</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/524411405397"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Contáctanos</span>
            </a>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 pb-16">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light" />
      <div className="absolute inset-0 opacity-20">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-primary-dark/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="max-w-3xl">
          <p className="text-accent-light text-sm sm:text-base font-semibold tracking-wide uppercase mb-4">
            Desde 2012 transformando organizaciones
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Un mundo en constante evolución requiere empresas que{" "}
            <span className="text-accent-light">evolucionen con él</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl">
            Descubre cómo IMACORP te apoya a adaptarte y prosperar. Somos tu aliado estratégico en
            Recursos Humanos, Desarrollo Organizacional y Customer Experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-white/90 text-primary px-8 py-4 rounded-full text-lg font-semibold transition-colors"
            >
              Conoce nuestros servicios
            </a>
            <a
              href="https://wa.me/524411405397"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors shadow-lg shadow-accent/30"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Agenda una consulta
            </a>
          </div>
        </div>
      </div>
      <ScrollArrow targetId="nosotros" />
    </section>
  );
}

function AboutSection() {
  return (
    <section id="nosotros" className="relative py-20 sm:py-28 bg-white pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-3">Quiénes Somos</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Tu aliado estratégico para el desarrollo integral de tu organización
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-6">
              Somos un equipo multidisciplinario apasionado por ayudar a las empresas y sus
              colaboradores a alcanzar su máximo potencial de manera integral. Valoramos a cada
              integrante y los impulsamos a mejorar a través de herramientas que brindan
              visibilidad, claridad y enfoque.
            </p>
            <p className="text-muted text-lg leading-relaxed mb-8">
              Nuestras áreas de especialidad incluyen Recursos Humanos, Desarrollo Organizacional,
              Customer Experience y Salud Humana Organizacional.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 rounded-xl bg-secondary">
                <p className="text-3xl font-bold text-primary">+12</p>
                <p className="text-sm text-muted mt-1">Años de experiencia</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-secondary">
                <p className="text-3xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted mt-1">Efectividad en blindaje documental</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/team.jpg"
                alt="Equipo de trabajo colaborando"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-xl shadow-lg hidden sm:block">
              <p className="text-sm font-medium opacity-80">Nuestra visión</p>
              <p className="text-lg font-bold">7 millones</p>
              <p className="text-sm opacity-80">de profesionales felices para 2049</p>
            </div>
          </div>
        </div>
      </div>
      <ScrollArrowDark targetId="pilares" />
    </section>
  );
}

function ValuePillars() {
  const pillars = [
    {
      image: "/images/pillar-security.jpg",
      title: "Seguridad Operacional",
      description: "Certeza legal y operativa a través de documentación, detección de necesidades y comunicación efectiva.",
    },
    {
      image: "/images/pillar-cx.jpg",
      title: "Customer Experience",
      description: "Evaluamos el servicio al cliente para fortalecer lo que funciona y mejorar continuamente.",
    },
    {
      image: "/images/pillar-culture.jpg",
      title: "Cultura Organizacional",
      description: "Desarrollo de talento mediante diagnósticos: clima laboral, PSW y evaluaciones 360°.",
    },
    {
      image: "/images/pillar-strategy.jpg",
      title: "Visibilidad a lo Esencial",
      description: "Planeación estratégica que libera recursos y guía decisiones sostenibles.",
    },
  ];

  return (
    <section id="pilares" className="relative py-20 sm:py-28 pb-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-3">Nuestros Pilares</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Lo que nos distingue
          </h2>
        </div>

        {/* Mobile: horizontal scroll cards with text always visible */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:hidden">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="snap-center shrink-0 w-[85vw] rounded-2xl overflow-hidden shadow-lg"
            >
              <div className="relative h-48">
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-4 left-5 right-5 text-lg font-bold text-white">{pillar.title}</h3>
              </div>
              <div className="bg-white p-5">
                <p className="text-muted text-sm leading-relaxed">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: grid with hover reveal */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group relative rounded-2xl overflow-hidden h-80 shadow-md hover:shadow-2xl transition-shadow"
            >
              <Image
                src={pillar.image}
                alt={pillar.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-lg font-bold mb-2">{pillar.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ScrollArrowDark targetId="servicios" />
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      title: "Recursos Humanos",
      description: "Fungimos como el departamento de RH que tu organización necesita a un costo óptimo. Integración gradual de alto valor, escucha activa, atención, asignación de responsabilidades y documentación sólida.",
      image: "/images/service-rh.jpg",
      cta: "Conoce más",
    },
    {
      title: "Sistema Directivo",
      description: "Análisis preliminar que proporciona una radiografía organizacional de líderes, equipos y aliados estratégicos, identificando oportunidades para optimizar la toma de decisiones y la ejecución estratégica.",
      image: "/images/service-directivo.jpg",
      cta: "Conoce más",
    },
    {
      title: "Atracción de Talento",
      description: "Campañas de equipos multidisciplinarios para atraer el talento necesario con acompañamiento continuo. Invertir en el talento es invertir en el futuro de tu organización.",
      image: "/images/service-talento.jpg",
      cta: "Conoce más",
    },
    {
      title: "Customer Experience",
      description: "Evaluación del recorrido del cliente mediante Mystery Shopper, escucha activa, encuestas de satisfacción y más. Apertura, disposición y humildad para mejorar continuamente.",
      image: "/images/service-cx.jpg",
      cta: "Conoce más",
    },
    {
      title: "Salud Humana Organizacional",
      description: "Unificamos todos los servicios — productos, capacitación, evaluaciones — para enriquecer equipos, mejorar la calidad de vida y ayudar a las organizaciones a trascender.",
      image: "/images/service-salud.jpg",
      cta: "Conoce más",
    },
  ];

  return (
    <section id="servicios" className="relative py-20 sm:py-28 pb-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-3">Servicios Adaptativos</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Soluciones personalizadas para tu organización
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Nuestros servicios se adaptan a las necesidades únicas de cada organización,
            enfocados en mejorar la atención y el desarrollo integral.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-4">{service.description}</p>
                <a
                  href="https://wa.me/524411405397"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:text-primary-light transition-colors"
                >
                  {service.cta}
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ScrollArrowDark targetId="filosofia" />
    </section>
  );
}

function PhilosophySection() {
  const pillars = [
    {
      emoji: "📅",
      title: "El Día a Día",
      description: "Reuniones de alto valor: diarias (acciones claras), semanales (enfoque), mensuales/anuales (alineación estratégica).",
    },
    {
      emoji: "🧠",
      title: "Pensamiento Estratégico",
      description: "Reflexión para definir dirección, proporcionando claridad, certeza y propósito a cada miembro del equipo.",
    },
    {
      emoji: "🌱",
      title: "Talento con Evolución",
      description: "Identificamos compromiso y pasión, creando planes de crecimiento que transforman individuos en talento de alto rendimiento.",
    },
    {
      emoji: "📊",
      title: "Planeación y Ejecución",
      description: "Capacitación personalizada que transforma individuos en talento de alto rendimiento con resultados medibles.",
    },
  ];

  return (
    <section id="filosofia" className="py-20 sm:py-28 pb-28 bg-primary-dark text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <Image
          src="/images/philosophy-bg.jpg"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-accent-light font-semibold text-sm uppercase tracking-wide mb-3">Nuestra Filosofía</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Fluir de Manera Natural
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            El arte de la eficiencia con propósito. No se trata de hacer más, sino de hacer mejor.
            Transformamos el caos en claridad.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
              <div className="text-4xl mb-4">{pillar.emoji}</div>
              <h3 className="text-lg font-bold mb-3">{pillar.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
      <ScrollArrow targetId="resultados" />
    </section>
  );
}

function MetricsSection() {
  const metrics = [
    { value: "7M+", label: "Profesionales impactados como visión" },
    { value: "100%", label: "Efectividad en blindaje documental" },
    { value: "+50%", label: "Mejora en cultura organizacional" },
    { value: "-80%", label: "Reducción en riesgo de multas" },
  ];

  return (
    <section id="resultados" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric) => (
            <div key={metric.label} className="text-center">
              <AnimatedCounter
                value={metric.value}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-2 block"
              />
              <p className="text-muted text-sm sm:text-base">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AlliancesSection() {
  return (
    <section id="alianzas" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-3">Alianzas Estratégicas</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Dream Makers
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-6">
              Acompañamiento continuo con acciones específicas, realizado con corazón, pasión y talento.
              Integramos aliados estratégicos para potenciar nuestro impacto en tu organización.
            </p>
            <p className="text-muted text-lg leading-relaxed mb-8">
              <span className="font-semibold text-foreground">Juntos, llegamos más lejos.</span>{" "}
              Creemos en la fuerza de las alianzas para crear colaboradores equilibrados y organizaciones prósperas.
            </p>
            <a
              href="https://wa.me/524411405397"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white px-6 py-3 rounded-full font-semibold transition-colors"
            >
              Conoce nuestras alianzas
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/alliances.jpg"
              alt="Alianzas estratégicas y colaboración"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ClientsSection() {
  return (
    <section id="clientes" className="py-20 sm:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-3">Nuestros Clientes</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Empresas que han vivido la experiencia
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Más de una década ayudando a organizaciones de diversos sectores a alcanzar su máximo potencial.
          </p>
        </div>

        <ClientCarousel />

        <p className="text-center text-muted text-sm mt-8">
          Y muchas más empresas que confían en nosotros para su desarrollo organizacional.
        </p>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-br from-primary via-primary-light to-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
          ¿Listo para transformar tu organización?
        </h2>
        <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
          Agenda una consulta sin compromiso y descubre cómo podemos ayudarte a alcanzar
          el máximo potencial de tu equipo y tu empresa.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/524411405397"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1da851] text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors shadow-lg"
          >
            <WhatsAppIcon className="w-6 h-6" />
            Escríbenos por WhatsApp
          </a>
          <a
            href="mailto:gerencia@imacorpmx.com"
            className="inline-flex items-center justify-center gap-3 border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors"
          >
            <MailIcon className="w-5 h-5" />
            Envía un correo
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="bg-white rounded-lg p-2 inline-block mb-4">
              <Image
                src="/images/logo.jpg"
                alt="IMACORP Logo"
                width={120}
                height={42}
                className="h-8 w-auto"
              />
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Equipo multidisciplinario apasionado por ayudar a empresas y colaboradores
              a alcanzar su máximo potencial.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wide mb-4">Servicios</h4>
            <ul className="space-y-2 text-white/60 text-sm">
              <li><a href="#servicios" className="hover:text-white transition-colors">Recursos Humanos</a></li>
              <li><a href="#servicios" className="hover:text-white transition-colors">Sistema Directivo</a></li>
              <li><a href="#servicios" className="hover:text-white transition-colors">Atracción de Talento</a></li>
              <li><a href="#servicios" className="hover:text-white transition-colors">Customer Experience</a></li>
              <li><a href="#servicios" className="hover:text-white transition-colors">Salud Humana Organizacional</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wide mb-4">Empresa</h4>
            <ul className="space-y-2 text-white/60 text-sm">
              <li><a href="#nosotros" className="hover:text-white transition-colors">Nosotros</a></li>
              <li><a href="#filosofia" className="hover:text-white transition-colors">Filosofía</a></li>
              <li><a href="#alianzas" className="hover:text-white transition-colors">Alianzas</a></li>
              <li><a href="#clientes" className="hover:text-white transition-colors">Clientes</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wide mb-4">Contacto</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li className="flex items-center gap-2">
                <PhoneIcon className="w-4 h-4 shrink-0" />
                <a href="tel:+524411405397" className="hover:text-white transition-colors">(44) 1140 5397</a>
              </li>
              <li className="flex items-center gap-2">
                <MailIcon className="w-4 h-4 shrink-0" />
                <a href="mailto:gerencia@imacorpmx.com" className="hover:text-white transition-colors">gerencia@imacorpmx.com</a>
              </li>
              <li className="flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <a href="https://wa.me/524411405397" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">IMACORP {new Date().getFullYear()}. Todos los derechos reservados.</p>
          <a href="#" className="text-white/40 text-sm hover:text-white/60 transition-colors">Aviso de Privacidad</a>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/524411405397"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#1da851] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110"
      aria-label="Contactar por WhatsApp"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ValuePillars />
        <ServicesSection />
        <PhilosophySection />
        <MetricsSection />
        <AlliancesSection />
        <ClientsSection />
        <CTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
