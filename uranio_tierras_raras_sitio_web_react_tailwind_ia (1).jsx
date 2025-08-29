import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, ChevronRight, ClipboardCheck, FlaskConical, LineChart, MessageSquare, Settings, ShieldCheck, Store, Users } from "lucide-react";

/*
  URANIO TIERRAS RARAS — Sitio corporativo con chatbot IA (demo)
  Tecnologías: React + Tailwind + shadcn/ui + Framer Motion + lucide-react

  ✅ Qué incluye
   - Navbar con scroll suave
   - Hero corporativo
   - Sección Servicios (ISO 9001, ISO/IEC 17025, Auditoría minera y laboratorio)
   - Sección Industrias
   - Llamado a la acción (CTA)
   - Contacto con formulario (listo para Formspree o backend propio) + enlace WhatsApp
   - Chatbot IA (demo local, sin backend) con respuestas basadas en reglas; botón flotante

  🛠️ Cómo desplegar en Vercel
   1) Crea un proyecto Next.js o Vite + React y añade Tailwind y shadcn/ui
   2) Copia este archivo como `App.jsx` (Vite) o como un componente en `app/page.tsx` (Next.js)
   3) Ajusta el componente como entrada principal
   4) Conecta tu repo a Vercel y despliega

  🔌 Para conectar un LLM real (OpenAI/Azure/otros)
   - Reemplaza `RuleBasedBot` por llamadas a tu endpoint en `ChatbotWidget`.
   - Mantén el estado de conversación y muestra streamed responses si quieres.

  📱 WhatsApp
   - Cambia el número del enlace `wa.me` en la sección Contacto.

  © 2025 URANIO TIERRAS RARAS — Hecho con ❤️ por Marcelo + IA
*/

// Paleta y utilidades UI
const brand = {
  primary: "from-emerald-500 via-teal-500 to-cyan-500",
  dark: "slate-900",
  light: "slate-50",
};

const Container = ({ children }) => (
  <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
);

const Section = ({ id, className = "", children }) => (
  <section id={id} className={`py-16 sm:py-20 ${className}`}>{children}</section>
);

const useSmoothScroll = () => {
  const onClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return onClick;
};

// Navbar
const Navbar = () => {
  const onClick = useSmoothScroll();
  const links = [
    { href: "#inicio", label: "Inicio" },
    { href: "#servicios", label: "Servicios" },
    { href: "#industrias", label: "Industrias" },
    { href: "#contacto", label: "Contacto" },
  ];

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2 font-semibold tracking-tight" onClick={(e)=>onClick(e, 'inicio')}>
            <span className={`inline-block h-6 w-6 rounded bg-gradient-to-r ${brand.primary}`} />
            <span className="text-slate-100">URANIO TIERRAS RARAS</span>
          </a>
          <nav className="hidden gap-6 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e)=>onClick(e, l.href.replace('#',''))}
                className="text-sm text-slate-200/80 transition hover:text-slate-100"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#contacto"
              onClick={(e)=>onClick(e, 'contacto')}
              className="hidden rounded-xl bg-gradient-to-r px-4 py-2 text-sm font-medium text-white shadow md:block"
              style={{ backgroundImage: "linear-gradient(90deg, #10b981, #14b8a6, #06b6d4)" }}
            >
              Solicitar propuesta
            </a>
          </div>
        </div>
      </Container>
    </header>
  );
};

// Hero
const Hero = () => {
  return (
    <Section id="inicio" className="relative overflow-hidden bg-slate-950 pt-28 text-slate-100">
      <div className="pointer-events-none absolute inset-0 opacity-30" style={{backgroundImage: "radial-gradient(1000px 400px at 10% -10%, rgba(16,185,129,.25), transparent), radial-gradient(800px 300px at 90% 10%, rgba(6,182,212,.2), transparent)"}} />
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:.6}}>
            <h1 className="text-3xl font-bold sm:text-5xl">
              Excelencia en **Gestión de Calidad** para Minería y Laboratorio
            </h1>
            <p className="mt-5 max-w-xl text-base text-slate-300">
              URANIO TIERRAS RARAS impulsa tu competitividad con auditorías <strong>ISO 9001</strong>, implementación <strong>ISO/IEC 17025</strong> y soluciones digitales con <strong>IA</strong> para plantas de concentración, laboratorios y proveedores industriales.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Badge className="bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30">IQNet Ready</Badge>
              <Badge className="bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/30">IA integrada</Badge>
              <Badge className="bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/30">Enfoque minero</Badge>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button className="rounded-xl" asChild>
                <a href="#servicios">Ver servicios</a>
              </Button>
              <Button variant="outline" className="rounded-xl border-teal-400/40 text-slate-100 hover:bg-teal-900/20" asChild>
                <a href="#contacto">Hablar con un asesor</a>
              </Button>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:.6, delay:.1}}>
            <div className="relative">
              <div className={`absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-r ${brand.primary} opacity-30 blur-2xl`} />
              <Card className="rounded-3xl bg-slate-900/60 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-100">
                    <ShieldCheck className="h-5 w-5" /> Sistema integrado de calidad
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Roadmap digital + normativo para tu organización.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3 text-slate-200">
                  <FeatureRow icon={<ClipboardCheck className="h-5 w-5" />} title="ISO 9001" desc="Diseño, documentación y despliegue del SGC" />
                  <FeatureRow icon={<FlaskConical className="h-5 w-5" />} title="ISO/IEC 17025" desc="Ensayos, validación y trazabilidad" />
                  <FeatureRow icon={<Settings className="h-5 w-5" />} title="Automatización" desc="Workflows, formularios y paneles" />
                  <FeatureRow icon={<LineChart className="h-5 w-5" />} title="Analítica" desc="KPIs, no conformidades, acciones" />
                </CardContent>
                <CardFooter>
                  <Button className="rounded-xl" asChild>
                    <a href="#contacto">Solicitar diagnóstico</a>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
};

const FeatureRow = ({ icon, title, desc }) => (
  <div className="flex items-start gap-3">
    <div className="mt-0.5">{icon}</div>
    <div>
      <div className="font-medium text-slate-100">{title}</div>
      <div className="text-sm text-slate-300">{desc}</div>
    </div>
  </div>
);

// Servicios
const Servicios = () => {
  const servicios = [
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: "Auditoría ISO 9001",
      desc: "Plan anual de auditorías, preparación para certificación, gestión de riesgos, enfoque a procesos.",
      bullets: ["Gap analysis + plan", "Mapa de procesos y KPIs", "Formación de auditores internos"],
    },
    {
      icon: <FlaskConical className="h-6 w-6" />,
      title: "ISO/IEC 17025 en laboratorio",
      desc: "Implementación técnica, validaciones, incertidumbre, trazabilidad metrológica y control de calidad.",
      bullets: ["POE/IT y verificación", "Cartas de control y CRM", "Preparación de acreditación"],
    },
    {
      icon: <Settings className="h-6 w-6" />,
      title: "Automatización con IA",
      desc: "Chatbots, clasificadores de no conformidades, generación de informes y paneles de mando.",
      bullets: ["Chatbot normativo", "RPA de documentos", "Dashboards para dirección"],
    },
    {
      icon: <Store className="h-6 w-6" />,
      title: "Tienda digital B2B",
      desc: "Venta de servicios, cursos y consultorías con pagos y agenda integrada.",
      bullets: ["Catálogo y carritos", "Pasarelas de pago", "Reserva de sesiones"],
    },
  ];

  return (
    <Section id="servicios" className="bg-slate-50">
      <Container>
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold sm:text-4xl">Servicios</h2>
          <p className="mt-3 text-slate-600">Soluciones integrales para calidad, laboratorio y digitalización.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {servicios.map((s, idx) => (
            <motion.div key={idx} initial={{opacity:0, y:12}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:.4, delay: idx*0.05}}>
              <Card className="h-full rounded-3xl">
                <CardHeader>
                  <div className="mb-2 text-emerald-600">{s.icon}</div>
                  <CardTitle>{s.title}</CardTitle>
                  <CardDescription>{s.desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {s.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4" /> {b}</li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full rounded-xl" variant="secondary">
                    Solicitar propuesta <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

// Industrias
const Industrias = () => {
  const chips = ["Minería y beneficio", "Laboratorios de ensayo", "Metalmecánica", "Energía e infraestructura", "Agroindustrial", "Cadenas de suministro"];
  return (
    <Section id="industrias" className="bg-white">
      <Container>
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold sm:text-4xl">Industrias a las que servimos</h2>
          <p className="mt-3 text-slate-600">Experiencia real en plantas de concentración, laboratorios químicos y entornos regulados.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {chips.map((c, i) => (
            <Badge key={i} className="rounded-full bg-slate-100 text-slate-700 ring-1 ring-slate-200">{c}</Badge>
          ))}
        </div>
      </Container>
    </Section>
  );
};

// CTA
const CTA = () => (
  <Section className="relative overflow-hidden bg-slate-950 py-20 text-slate-100">
    <div className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${brand.primary} opacity-10`} />
    <Container>
      <div className="grid items-center gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <h3 className="text-2xl font-semibold sm:text-3xl">¿Listo para acelerar tu certificación y digitalización?</h3>
          <p className="mt-2 max-w-2xl text-slate-300">Creamos el sistema, lo operamos contigo y lo dejamos escalable — con datos trazables y evidencias sólidas.</p>
        </div>
        <div className="flex justify-start md:justify-end">
          <Button className="rounded-xl" asChild>
            <a href="#contacto">Agendar llamada</a>
          </Button>
        </div>
      </div>
    </Container>
  </Section>
);

// Contacto
const Contacto = () => {
  const [sent, setSent] = useState(false);
  const formRef = useRef(null);

  const onSubmit = (e) => {
    e.preventDefault();
    // 👉 Opción 1: usar Formspree (reemplaza la URL de action)
    // 👉 Opción 2: manejar submit vía fetch a tu backend
    setSent(true);
    formRef.current?.reset();
  };

  return (
    <Section id="contacto" className="bg-slate-50">
      <Container>
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-center text-2xl font-bold sm:text-3xl">Contacto</h3>
          <p className="mt-2 text-center text-slate-600">Cuéntanos tu caso y recibe una propuesta técnica.</p>
          <Separator className="my-6" />
          <form ref={formRef} onSubmit={onSubmit} /* action="https://formspree.io/f/TU_ID" method="POST" */ className="grid gap-4">
            <div className="grid gap-2 sm:grid-cols-2">
              <Input required name="nombre" placeholder="Nombre y apellido" className="rounded-xl" />
              <Input required type="email" name="email" placeholder="Email" className="rounded-xl" />
            </div>
            <Input name="empresa" placeholder="Empresa (opcional)" className="rounded-xl" />
            <Textarea required name="mensaje" placeholder="Describe tu necesidad (ISO 9001, 17025, auditoría, automatización, etc.)" className="min-h-[120px] rounded-2xl" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button type="submit" className="rounded-xl">Enviar</Button>
              <a
                className="text-sm text-emerald-700 underline"
                href="https://wa.me/59170000000?text=Hola%20URANIO%20TIERRAS%20RARAS%2C%20necesito%20una%20propuesta"
                target="_blank" rel="noreferrer"
              >
                WhatsApp directo
              </a>
            </div>
            {sent && (
              <p className="text-sm text-emerald-700">¡Gracias! Te contactaremos pronto.</p>
            )}
          </form>
        </div>
      </Container>
    </Section>
  );
};

// Chatbot (demo local sin backend)
const ruleBase = [
  {
    test: /(iso\s*9001|sgc|calidad)/i,
    reply: "ISO 9001: definimos el contexto, mapa de procesos, riesgos, indicadores y auditorías internas. Tiempo típico: 8–16 semanas según alcance.",
  },
  {
    test: /(17025|laboratorio|ensayo|calibraci[óo]n)/i,
    reply: "ISO/IEC 17025: gestionamos validación de métodos, estimación de incertidumbre, trazabilidad metrológica y control de calidad.",
  },
  {
    test: /(min(eri|er[íi])a|planta|concentraci[óo]n|metal)/i,
    reply: "Sector minero: experiencia en preparación de muestras, AAS, control de procesos y auditorías en plantas de concentración.",
  },
  {
    test: /(tienda|e-?commerce|pasarela|pagos)/i,
    reply: "Tienda digital B2B: catálogo, carritos, pasarelas de pago y reservas de consultoría con facturación automática.",
  },
  {
    test: /(precio|costos|cotiza|propuesta)/i,
    reply: "Para una propuesta formal, comparte alcance, número de procesos/líneas, tamaño del laboratorio y plazos. Podemos enviar cotización en 24–48 h.",
  },
];

function RuleBasedBot(query) {
  for (const r of ruleBase) {
    if (r.test.test(query)) return r.reply;
  }
  return "Soy un asistente de demo. Déjame tus datos en CONTACTO y un consultor te responde. Puedes preguntar por ISO 9001, ISO/IEC 17025 o tienda digital.";
}

const ChatbotWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hola, soy el asistente de URANIO TIERRAS RARAS. ¿En qué te apoyo?" },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef(null);

  const send = () => {
    const q = input.trim();
    if (!q) return;
    const userMsg = { role: "user", text: q };
    const botMsg = { role: "bot", text: RuleBasedBot(q) };
    setMessages((m) => [...m, userMsg, botMsg]);
    setInput("");
    setTimeout(() => {
      listRef.current?.lastElementChild?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <>
      {/* Botón flotante */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 rounded-full bg-slate-900 p-4 text-slate-100 shadow-xl ring-1 ring-white/10 transition hover:scale-105"
        aria-label="Abrir chatbot"
      >
        <MessageSquare className="h-6 w-6" />
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[92vw] max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center justify-between gap-2 bg-slate-900 px-3 py-2 text-slate-100">
            <div className="flex items-center gap-2">
              <span className={`inline-block h-2.5 w-2.5 rounded-full bg-gradient-to-r ${brand.primary}`} />
              <span className="text-sm font-medium">Asistente URANIO TIERRAS RARAS</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-sm opacity-80 hover:opacity-100">Cerrar</button>
          </div>
          <div ref={listRef} className="max-h-80 space-y-3 overflow-y-auto bg-slate-50 p-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${m.role==='user' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-800 border border-slate-200'}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 border-t border-slate-200 p-2">
            <Input
              value={input}
              onChange={(e)=>setInput(e.target.value)}
              placeholder="Escribe tu consulta..."
              className="rounded-xl"
              onKeyDown={(e)=>{ if(e.key==='Enter') send(); }}
            />
            <Button onClick={send} className="rounded-xl">Enviar</Button>
          </div>
        </div>
      )}
    </>
  );
};

// Footer
const Footer = () => (
  <footer className="border-t border-slate-200 bg-white py-10 text-slate-600">
    <Container>
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <span className={`inline-block h-6 w-6 rounded bg-gradient-to-r ${brand.primary}`} />
            URANIO TIERRAS RARAS
          </div>
          <p className="mt-2 max-w-sm text-sm">Auditoría y consultoría en calidad, laboratorios y digitalización con IA. Operamos en Bolivia y Chile. Proyección regional.</p>
        </div>
        <div>
          <div className="font-medium text-slate-900">Servicios</div>
          <ul className="mt-2 space-y-1 text-sm">
            <li>ISO 9001</li>
            <li>ISO/IEC 17025</li>
            <li>Automatización con IA</li>
            <li>Tienda digital B2B</li>
          </ul>
        </div>
        <div>
          <div className="font-medium text-slate-900">Contacto</div>
          <ul className="mt-2 space-y-1 text-sm">
            <li>Email: uranio45tierrasraras@gmail.com.com (ejemplo)</li>
            <li>WhatsApp: +591 71101322 (ejemplo)</li>
            <li>Horarios: Lun–Vie 9:00–18:00</li>
          </ul>
        </div>
      </div>
      <div className="mt-8 text-xs text-slate-500">© {new Date().getFullYear()} URANIO TIERRAS RARAS. Todos los derechos reservados.</div>
    </Container>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Servicios />
        <Industrias />
        <CTA />
        <Contacto />
        <ChatbotWidget />
      </main>
      <Footer />
    </div>
  );
}
