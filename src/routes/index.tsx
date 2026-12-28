import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Award,
  Bath,
  CalendarHeart,
  Clock,
  Ear,
  Home,
  MapPin,
  Menu,
  Scissors,
  Sparkles,
  SprayCan,
  Star,
  Wind,
  X,
  HeartHandshake,
  Footprints,
  type LucideIcon,
} from "lucide-react";

import logoAsset from "@/assets/baby-groomer-logo.png.asset.json";
import certificadoAsset from "@/assets/certificado-lumax.jpg.asset.json";
import diplomaAsset from "@/assets/priscila-diploma-lumax.jpg.asset.json";
import trabajo1 from "@/assets/trabajo-1.jpg.asset.json";
import trabajo2 from "@/assets/trabajo-2.jpg.asset.json";
import trabajo3 from "@/assets/trabajo-3.jpg.asset.json";
import trabajo4 from "@/assets/trabajo-4.jpg.asset.json";
import trabajo5 from "@/assets/trabajo-5.jpg.asset.json";
import trabajo6 from "@/assets/trabajo-6.jpg.asset.json";
import trabajo7 from "@/assets/trabajo-7.jpg.asset.json";
import { InstagramIcon, PawMark, WhatsAppIcon } from "@/components/brand-icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const WHATSAPP_TURNO =
  "https://wa.me/5491121725652?text=Hola!%20Quisiera%20consultar%20por%20un%20turno%20de%20peluquer%C3%ADa%20canina%20a%20domicilio";
const WHATSAPP = "https://wa.me/5491121725652";
const GOOGLE_REVIEWS = "https://maps.app.goo.gl/PNL8x6Bqeb7DYQZm7";
const INSTAGRAM = "https://www.instagram.com/baby.groomer?psln=MW11eXF2ejZxcDhnag==";

const TITLE = "Baby Groomer — Baño y Peluquería Canina a Domicilio en Pilar";
const DESCRIPTION =
  "Estética canina profesional en la comodidad de tu hogar, en Pilar, Buenos Aires. Sin estrés ni traslados para tu mascota. Pedí tu turno por WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#servicios", label: "Servicios" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#faq", label: "Preguntas Frecuentes" },
];

const STEPS = [
  {
    icon: CalendarHeart,
    title: "Reservá tu turno",
    text: "Escribinos por WhatsApp indicando raza, tamaño y zona.",
  },
  {
    icon: Home,
    title: "Visita a tu domicilio",
    text: "Vamos hasta tu casa en Pilar con todas las herramientas profesionales.",
  },
  {
    icon: HeartHandshake,
    title: "Sesión sin estrés",
    text: "Realizamos el baño y corte en un ambiente familiar donde tu perro se siente seguro.",
  },
  {
    icon: Sparkles,
    title: "Todo impecable",
    text: "Dejamos el área de trabajo limpia y ordenada al finalizar.",
  },
] satisfies { icon: LucideIcon; title: string; text: string }[];

const SERVICES = [
  {
    icon: Scissors,
    title: "Corte de Pelo Estético y de Raza",
    text: "Adaptado al estilo deseado y tipo de manto.",
  },
  {
    icon: Bath,
    title: "Baño Completo Hipoalergénico",
    text: "Con shampoo revitalizante y acondicionador nutritivo según su piel.",
  },
  {
    icon: Wind,
    title: "Desenredado y Deslanado",
    text: "Eliminación de nudos y pelo muerto para reducir la caída.",
  },
  {
    icon: Footprints,
    title: "Corte de Uñas",
    text: "Técnica cuidadosa para evitar molestias al caminar.",
  },
  {
    icon: Ear,
    title: "Limpieza de Oídos",
    text: "Higiene suave y profunda para prevenir infecciones.",
  },
  {
    icon: SprayCan,
    title: "Higiene General y Perfume",
    text: "Terminación prolija con productos suaves aptos para mascotas.",
  },
] satisfies { icon: LucideIcon; title: string; text: string }[];

const WORKS = [
  { src: trabajo1.url, alt: "Schnauzer recién peinado con moño rojo" },
  { src: trabajo2.url, alt: "Caniche blanco esponjoso con pañuelo floreado" },
  { src: trabajo3.url, alt: "Caniche color damasco con moño verde" },
  { src: trabajo4.url, alt: "Caniche gris con babero de esmoquin y moño rojo" },
  { src: trabajo5.url, alt: "Cocker dorado con moño lila" },
  { src: trabajo6.url, alt: "Perro blanco y negro con moño azul" },
  { src: trabajo7.url, alt: "Cachorro de pelo duro con moño celeste" },
];

const TESTIMONIALS = [
  {
    name: "Carolina M.",
    rating: 5,
    pet: "mamá de Lola (Caniche)",
    text: "Llegó a la hora exacta que habíamos acordado y con todo lo necesario. Súper puntual y prolija, dejó el lavadero impecable.",
  },
  {
    name: "Martín R.",
    rating: 5,
    pet: "papá de Rocco (Schnauzer)",
    text: "Rocco es muy miedoso y siempre la pasaba mal en la peluquería. Acá lo trataron con una paciencia y un cariño increíbles. ¡Quedó tranquilo!",
  },
  {
    name: "Florencia G.",
    rating: 5,
    pet: "mamá de Mía (Shih Tzu)",
    text: "El corte quedó hermoso, parejo y tal cual lo pedí. Se nota la formación profesional en cada detalle. ¡Ya reservamos el próximo turno!",
  },
];

const FAQS = [
  {
    q: "¿Cuánto tiempo dura el servicio?",
    a: "Entre 1 y 2 horas según el tamaño y el pelaje, sin apuros.",
  },
  {
    q: "¿Qué necesito tener en casa para el servicio?",
    a: "Solo un espacio cómodo como el baño o lavadero con acceso a agua y enchufe; llevamos todas las herramientas.",
  },
  {
    q: "¿Cómo se calculan los precios?",
    a: "Varían según el peso, tipo de pelo y estado del manto; consultá presupuesto exacto por WhatsApp.",
  },
  {
    q: "¿Qué tipo de productos utilizan?",
    a: "Productos hipoalergénicos de calidad profesional específicos para cada piel.",
  },
];

const waButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp font-bold text-whatsapp-foreground shadow-soft transition hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-foreground";

function Logo({ large = false }: { large?: boolean }) {
  return (
    <a href="#inicio" className="flex min-w-0 items-center gap-2 sm:gap-3">
      <img
        src={logoAsset.url}
        alt="Logo de Baby Groomer"
        width={640}
        height={640}
        className={
          large
            ? "size-24 shrink-0 rounded-3xl border-2 border-background object-cover shadow-soft"
            : "size-10 shrink-0 rounded-full sm:size-12 border border-primary/40 object-cover"
        }
        {...(large ? { loading: "lazy" as const } : { fetchPriority: "high" as const })}
      />
      <span className="min-w-0 leading-none">
        <span className="block truncate text-foreground">
          <span className="font-script text-xl text-primary-deep sm:text-2xl">Baby</span>{" "}
          <span className="text-xs font-extrabold tracking-[0.04em] text-gold-deep uppercase sm:text-sm sm:tracking-[0.18em]">
            Groomer
          </span>
        </span>
        <span className="mt-1 block truncate text-[0.6rem] font-semibold tracking-wide text-foreground/70 sm:text-[0.68rem] sm:tracking-wider uppercase">
          Peluquería Canina
        </span>
      </span>
    </a>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold tracking-[0.25em] text-gold-deep uppercase">{eyebrow}</p>
      <h2 className="mt-3 font-script text-4xl leading-tight text-primary-deep sm:text-5xl">
        {title}
      </h2>
      <div className="mx-auto mt-4 flex items-center justify-center gap-2 text-primary">
        <span className="h-px w-10 bg-primary/50" />
        <PawMark className="size-4" />
        <span className="h-px w-10 bg-primary/50" />
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-3 py-3 sm:gap-3 sm:px-6">
        <Logo />
        <div className="flex items-center gap-2">
          <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-foreground/80 transition hover:text-primary-deep"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={WHATSAPP_TURNO}
            target="_blank"
            rel="noopener noreferrer"
            className={`${waButton} px-3.5 py-2.5 text-sm whitespace-nowrap sm:px-4 lg:ml-4`}
          >
            <WhatsAppIcon className="hidden size-4 sm:block" />
            Pedir Turno
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/40 text-primary-deep lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="menu-movil"
          aria-label="Menú móvil"
          className="border-t border-border bg-background px-4 py-2 lg:hidden"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 text-base font-semibold text-foreground hover:bg-cream"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-hero">
      <PawMark className="pointer-events-none absolute -top-6 -left-8 size-40 rotate-[-18deg] text-background/60" />
      <PawMark className="pointer-events-none absolute right-[-2rem] bottom-10 size-56 rotate-[22deg] text-background/60" />
      <PawMark className="pointer-events-none absolute top-24 right-[12%] hidden size-14 rotate-12 text-primary/25 md:block" />
      <PawMark className="pointer-events-none absolute bottom-24 left-[10%] hidden size-10 -rotate-12 text-primary/25 md:block" />

      <div className="relative mx-auto max-w-4xl px-5 pt-14 pb-16 text-center sm:px-6 sm:pt-20 sm:pb-24">
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/70 px-4 py-1.5 text-xs font-bold tracking-wider text-primary-deep uppercase">
          <MapPin className="size-3.5" />
          Pilar, Buenos Aires
        </p>
        <h1 className="mt-6 font-script text-[2.9rem] leading-[1.1] text-primary-deep sm:text-7xl">
          Baño y Peluquería Canina a Domicilio en Pilar
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-foreground/85 sm:text-xl">
          Estética canina profesional en la comodidad de tu hogar. Sin estrés ni traslados para tu
          mascota.
        </p>

        <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className={`${waButton} px-7 py-4 text-base sm:text-lg`}
          >
            <WhatsAppIcon className="size-5" />
            Reservar Turno por WhatsApp
          </a>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary bg-background/60 px-7 py-4 text-base font-bold text-primary-deep transition hover:-translate-y-0.5 hover:bg-background sm:text-lg"
          >
            <InstagramIcon className="size-5" />
            Ver Instagram
          </a>
        </div>

        <p className="mx-auto mt-8 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl border border-gold/50 bg-background/70 px-5 py-3 text-sm font-semibold text-foreground/85">
          <span aria-hidden="true">✨</span>
          <span>Atención personalizada</span>
          <span className="text-gold" aria-hidden="true">
            •
          </span>
          <span>Productos hipoalergénicos</span>
          <span className="text-gold" aria-hidden="true">
            •
          </span>
          <span>Alumna recibida de Lumax</span>
        </p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre-mi" className="bg-background py-16 sm:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 sm:px-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
        <div className="relative mx-auto w-full max-w-sm pr-10 pb-14 md:w-80">
          <img
            src={diplomaAsset.url}
            alt="Recibiendo el diploma de peluquería canina en la academia Lumax"
            width={966}
            height={1200}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-3xl border-4 border-background object-cover shadow-soft ring-2 ring-blush"
          />
          <img
            src={certificadoAsset.url}
            alt="Certificado del taller de corte comercial de la academia Lumax"
            width={900}
            height={1200}
            loading="lazy"
            className="absolute right-0 bottom-0 aspect-[5/4] w-3/5 rotate-3 rounded-2xl border-4 border-background object-cover shadow-soft ring-2 ring-gold/60"
          />
        </div>
        <div className="text-center md:text-left">
          <p className="text-xs font-bold tracking-[0.25em] text-gold-deep uppercase">
            Sobre Baby Groomer
          </p>
          <h2 className="mt-3 font-script text-4xl leading-tight text-primary-deep sm:text-5xl">
            Amor, paciencia y formación profesional
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-foreground/85">
            Soy egresada de la escuela de estética canina Lumax. Creé Baby Groomer con el objetivo
            de brindar un servicio de peluquería y baño de excelencia directamente en tu casa,
            respetando los tiempos de cada mascota y priorizando siempre su bienestar, tranquilidad
            y cuidado.
          </p>
          <p className="mt-6 inline-flex items-center gap-3 rounded-full border-2 border-gold bg-gold-soft py-2 pr-5 pl-3 text-left">
            <Award className="size-8 shrink-0 text-gold-deep" />
            <span className="leading-tight">
              <span className="block text-[0.7rem] font-bold tracking-[0.2em] text-gold-deep uppercase">
                Formación Profesional
              </span>
              <span className="block font-script text-2xl text-gold-deep">en Lumax</span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Paso a paso"
          title="¿Cómo funciona nuestro servicio a domicilio?"
        />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="relative rounded-3xl border-2 border-blush bg-card p-6 pt-8 shadow-soft"
            >
              <span className="absolute -top-4 left-6 flex size-9 items-center justify-center rounded-full bg-primary text-base font-extrabold text-primary-foreground">
                {i + 1}
              </span>
              <step.icon className="size-8 text-primary" strokeWidth={1.6} />
              <h3 className="mt-4 text-lg font-extrabold text-foreground">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading eyebrow="Lo que hacemos" title="Nuestros Servicios" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <li
              key={s.title}
              className="group rounded-3xl border border-blush bg-cream p-6 transition hover:-translate-y-1 hover:shadow-soft"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl border border-gold/60 bg-background">
                <s.icon className="size-7 text-primary" strokeWidth={1.6} />
              </span>
              <h3 className="mt-5 text-lg font-extrabold text-foreground">{s.title}</h3>
              <span className="mt-3 block h-0.5 w-10 rounded-full bg-gold" />
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Works() {
  return (
    <section id="trabajos" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading eyebrow="Antes mimados, después divinos" title="Trabajos Realizados" />
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {WORKS.map((w) => (
            <li
              key={w.src}
              className="overflow-hidden rounded-3xl border-4 border-background shadow-soft ring-1 ring-blush"
            >
              <img
                src={w.src}
                alt={w.alt}
                width={900}
                height={1125}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition duration-500 hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Coverage() {
  return (
    <section id="zonas" className="bg-blush py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <SectionHeading eyebrow="Zonas de cobertura y horarios" title="Atención a domicilio en Pilar" />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl bg-card p-7 shadow-soft">
            <MapPin className="size-9 text-primary" strokeWidth={1.6} />
            <h3 className="mt-4 text-lg font-extrabold">Zona de cobertura</h3>
            <p className="mt-2 text-lg leading-relaxed text-muted-foreground">
              Realizamos visitas a domicilio en todo Pilar y barrios de la zona.
            </p>
          </div>
          <div className="rounded-3xl bg-card p-7 shadow-soft">
            <Clock className="size-9 text-primary" strokeWidth={1.6} />
            <h3 className="mt-4 text-lg font-extrabold">Horarios de atención</h3>
            <p className="mt-2 text-lg leading-relaxed text-muted-foreground">
              Lunes a Sábado de 9:00 a 20:00 hs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const STAR_FILTERS = [0, 5, 4, 3, 2, 1];

function Testimonials() {
  const [stars, setStars] = useState(0);
  const shown = stars === 0 ? TESTIMONIALS : TESTIMONIALS.filter((t) => t.rating === stars);
  return (
    <section id="testimonios" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading eyebrow="Clientes felices" title="Testimonios de Clientes" />
        <div
          role="group"
          aria-label="Filtrar reseñas por estrellas"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {STAR_FILTERS.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setStars(n)}
              aria-pressed={stars === n}
              aria-label={n === 0 ? "Todas las reseñas" : `${n} estrellas`}
              className={`inline-flex items-center gap-1 rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
                stars === n
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-blush bg-cream text-foreground/80 hover:border-primary"
              }`}
            >
              {n === 0 ? (
                "Todas"
              ) : (
                <>
                  {n}
                  <Star className="size-4 fill-gold text-gold" />
                </>
              )}
            </button>
          ))}
        </div>
        {shown.length === 0 ? (
          <p className="mt-10 text-center text-lg text-muted-foreground">
            No hay reseñas con esa cantidad de estrellas.
          </p>
        ) : (
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {shown.map((t) => (
              <li
                key={t.name}
                className="flex flex-col rounded-3xl border border-blush bg-cream p-7"
              >
                <div className="flex gap-1" role="img" aria-label={`${t.rating} de 5 estrellas`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`size-5 ${n <= t.rating ? "fill-gold text-gold" : "text-gold/40"}`}
                    />
                  ))}
                </div>
                <blockquote className="mt-4 grow leading-relaxed text-foreground/85">
                  “{t.text}”
                </blockquote>
                <p className="mt-5 font-extrabold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.pet}</p>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-10 text-center">
          <a
            href={GOOGLE_REVIEWS}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary bg-background px-7 py-4 text-base font-bold text-primary-deep transition hover:-translate-y-0.5 hover:bg-cream"
          >
            <Star className="size-5 fill-gold text-gold" />
            Ver todas las reseñas en Google
          </a>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <SectionHeading eyebrow="Resolvemos tus dudas" title="Preguntas Frecuentes" />
        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {FAQS.map((f) => (
            <AccordionItem
              key={f.q}
              value={f.q}
              className="rounded-2xl border-2 border-blush bg-card px-5"
            >
              <AccordionTrigger className="py-5 text-base font-bold hover:no-underline [&>svg]:size-5 [&>svg]:text-primary">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-10 text-center">
          <a
            href={WHATSAPP_TURNO}
            target="_blank"
            rel="noopener noreferrer"
            className={`${waButton} px-7 py-4 text-base`}
          >
            <WhatsAppIcon className="size-5" />
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-blush pt-14 pb-28 sm:pb-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Logo large />
            <p className="mt-4 max-w-xs leading-relaxed text-foreground/80">
              Baño y peluquería canina a domicilio, con amor y paciencia.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-extrabold tracking-wider text-primary-deep uppercase">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3 font-semibold">
              <li>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-primary-deep"
                >
                  <WhatsAppIcon className="size-5 shrink-0 text-whatsapp-foreground" />
                  +54 9 11 2172-5652
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-primary-deep"
                >
                  <InstagramIcon className="size-5 shrink-0 text-primary-deep" />
                  @baby.groomer
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-extrabold tracking-wider text-primary-deep uppercase">
              Ubicación y horario
            </h3>
            <ul className="mt-4 space-y-3 font-semibold">
              <li className="flex items-center gap-2">
                <MapPin className="size-5 shrink-0 text-primary-deep" />
                Pilar, Buenos Aires
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-5 shrink-0 text-primary-deep" />
                Lunes a Sábado, 9:00 a 20:00 hs
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-primary/30 pt-6 text-center text-sm text-foreground/75">
          © {new Date().getFullYear()} Baby Groomer — Peluquería Canina. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <Services />
        <Works />
        <Coverage />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
      <a
        href={WHATSAPP_TURNO}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribinos por WhatsApp"
        className="fixed right-4 bottom-4 z-50 flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg ring-4 ring-background transition hover:scale-105 sm:right-6 sm:bottom-6 sm:size-16"
      >
        <WhatsAppIcon className="size-7 sm:size-8" />
      </a>
    </div>
  );
}
