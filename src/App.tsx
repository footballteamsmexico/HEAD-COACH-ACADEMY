/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, ArrowRight, Star, Mail, Share2, Globe, CheckCircle2, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    className="text-[11px] font-black uppercase tracking-[0.2em] hover:text-gray-600 transition-colors relative group"
  >
    {children}
    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full" />
  </a>
);

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '' 
}: { 
  children: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}) => {
  const baseStyles = "px-8 py-3 text-[11px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-black text-white hover:bg-gray-800",
    secondary: "bg-accent text-black hover:bg-yellow-400",
    outline: "border-2 border-black text-black hover:bg-black hover:text-white"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col selection:bg-accent selection:text-black">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-black">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-12 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="flex flex-col leading-none">
              <h1 className="text-2xl font-black tracking-tighter uppercase italic">Revista Head Coach</h1>
              <span className="text-[9px] font-bold tracking-[0.3em] uppercase opacity-60">Elite Coach Academy</span>
            </div>
            
            <nav className="hidden lg:flex items-center gap-8">
              <NavLink href="#">Recursos</NavLink>
              <NavLink href="#">Seminarios Web</NavLink>
              <NavLink href="#">Cursos</NavLink>
              <NavLink href="#">Acerca de</NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center border-b border-black py-1 px-2">
              <input 
                type="text" 
                placeholder="BUSCAR RECURSOS..." 
                className="bg-transparent border-none focus:ring-0 text-[10px] font-bold w-40 placeholder:text-gray-400"
              />
              <Search size={16} className="text-gray-400" />
            </div>
            <Button variant="primary" className="hidden sm:flex">
              Iniciar Sesión <ArrowRight size={14} />
            </Button>
            <button 
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden bg-white border-b border-black p-6 space-y-4"
          >
            <nav className="flex flex-col gap-4">
              <NavLink href="#">Recursos</NavLink>
              <NavLink href="#">Seminarios Web</NavLink>
              <NavLink href="#">Cursos</NavLink>
              <NavLink href="#">Acerca de</NavLink>
            </nav>
            <div className="pt-4">
              <Button variant="primary" className="w-full">Iniciar Sesión</Button>
            </div>
          </motion.div>
        )}
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="px-4 lg:px-12 py-16 lg:py-24 border-b border-black">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-6">
                <div className="inline-block bg-accent px-4 py-1 text-[10px] font-black tracking-[0.2em] uppercase">
                  Eleva tu Estrategia
                </div>
                <h2 className="text-5xl lg:text-8xl font-black leading-[0.9] tracking-tighter uppercase italic">
                  Domina el Juego: Recursos Profesionales para Coaches
                </h2>
                <p className="text-lg lg:text-xl max-w-xl font-medium leading-tight text-gray-800">
                  Libera tu potencial como entrenador con nuestras ediciones digitales premium, seminarios web interactivos y cursos en línea exhaustivos diseñados para el alto rendimiento.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <Button variant="primary" className="px-12 py-5 text-xs">
                  Explorar Recursos <ArrowRight size={18} />
                </Button>
                <Button variant="outline" className="px-12 py-5 text-xs">
                  Ver Cursos <ArrowRight size={18} />
                </Button>
              </div>

              <div className="flex gap-12 pt-8 border-t border-gray-100">
                <div>
                  <span className="block text-5xl font-black italic">25+</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Años de Exp.</span>
                </div>
                <div>
                  <span className="block text-5xl font-black italic">500+</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Playbooks</span>
                </div>
                <div>
                  <span className="block text-5xl font-black italic">12k</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Coaches</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="aspect-[4/5] bg-gray-100 border border-black overflow-hidden relative group shadow-[20px_20px_0px_0px_rgba(0,0,0,0.05)]"
              >
                <img 
                  src="https://picsum.photos/seed/coach1/800/1000" 
                  alt="Featured Edition"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 right-0 bg-accent p-8 max-w-[240px] border-l border-t border-black">
                  <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-2">Edición Actual</p>
                  <p className="text-lg font-black uppercase leading-tight italic">Estrategias de Temporada Elite</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Editions */}
        <section className="px-4 lg:px-12 py-24 bg-white">
          <div className="max-w-[1440px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-4xl lg:text-5xl font-black uppercase italic tracking-tighter">Ediciones Digitales Destacadas</h2>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mt-3">Los últimos manuales de jugadas y guías tácticas.</p>
              </div>
              <a href="#" className="text-xs font-black uppercase tracking-widest flex items-center gap-2 border-b-2 border-black pb-1 hover:text-gray-600 transition-colors">
                Ver todo <ArrowRight size={14} />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black border border-black">
              {[
                { title: "Guía de Liderazgo Táctico", price: "$34.99", img: "coach2" },
                { title: "Sistemas Ofensivos Modernos", price: "$34.99", img: "coach3" },
                { title: "Fuerza y Acondicionamiento", price: "$24.99", img: "coach4" },
                { title: "Biblia de la Fortaleza Mental", price: "$39.99", img: "coach5" }
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 group hover:bg-gray-50 transition-colors">
                  <div className="aspect-[3/4] bg-gray-100 mb-8 overflow-hidden border border-gray-200">
                    <img 
                      src={`https://picsum.photos/seed/${item.img}/600/800`} 
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-6">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="font-black uppercase italic text-xl leading-tight">{item.title}</h3>
                      <span className="text-sm font-bold whitespace-nowrap">{item.price}</span>
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Edición Digital</p>
                    <Button variant="primary" className="w-full py-4">Comprar ahora</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Webinars */}
        <section className="px-4 lg:px-12 py-24 bg-gray-50 border-y border-black">
          <div className="max-w-[1440px] mx-auto">
            <h2 className="text-4xl lg:text-5xl font-black uppercase italic tracking-tighter mb-16">Seminarios Web de Coaching en Vivo</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {[
                { 
                  date: "15", 
                  month: "OCT", 
                  title: "Estrategias Defensivas Modernas para Básquetbol de Preparatoria", 
                  speaker: "Coach Michael Anderson",
                  time: "7:00 PM CST • 2 Horas"
                },
                { 
                  date: "22", 
                  month: "OCT", 
                  title: "Nutrición para el Rendimiento Atlético Máximo", 
                  speaker: "Dra. Sarah Jenkins",
                  time: "6:30 PM CST • 1.5 Horas"
                }
              ].map((event, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ x: 10 }}
                  className="bg-white border-l-[16px] border-accent p-10 flex flex-col md:flex-row gap-10 items-center shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] border border-black"
                >
                  <div className="flex flex-col items-center justify-center min-w-[120px] h-[120px] bg-black text-white">
                    <span className="text-[11px] font-black uppercase tracking-widest">{event.month}</span>
                    <span className="text-5xl font-black italic leading-none">{event.date}</span>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 border border-black">En Vivo</span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{event.time}</span>
                    </div>
                    <h3 className="text-2xl font-black uppercase leading-tight italic">{event.title}</h3>
                    <p className="text-xs font-bold uppercase text-gray-500">{event.speaker}</p>
                  </div>
                  <Button variant="primary" className="shrink-0 px-10">Registrarse ahora</Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certification Courses */}
        <section className="px-4 lg:px-12 py-24 bg-white">
          <div className="max-w-[1440px] mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl lg:text-6xl font-black uppercase italic tracking-tighter">Cursos de Certificación</h2>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-4">Validados por profesionales de la industria.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black border border-black">
              {[
                { 
                  title: "Fundamentos de Liderazgo", 
                  desc: "Domina los aspectos psicológicos del manejo de equipos y el liderazgo inspirado.",
                  img: "coach6"
                },
                { 
                  title: "Mecánica de Velocidad Elite", 
                  desc: "Técnicas basadas en la ciencia para mejorar la aceleración y velocidad máxima.",
                  img: "coach7"
                },
                { 
                  title: "Especialista en Prevención", 
                  desc: "Aprende a identificar movimientos de alto riesgo e implementar protocolos.",
                  img: "coach8"
                }
              ].map((course, i) => (
                <div key={i} className="bg-white p-10 space-y-8 group hover:bg-gray-50 transition-colors">
                  <div className="aspect-video bg-gray-100 overflow-hidden relative border border-gray-200">
                    <img 
                      src={`https://picsum.photos/seed/${course.img}/800/450`} 
                      alt={course.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 border-[12px] border-white/20 pointer-events-none" />
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-3xl font-black uppercase italic leading-none">{course.title}</h3>
                    <p className="text-sm font-medium leading-relaxed text-gray-700">{course.desc}</p>
                    <div className="pt-6 border-t border-gray-100">
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-3">
                        <span>Progreso</span>
                        <span>0%</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100">
                        <div className="w-0 h-full bg-black" />
                      </div>
                    </div>
                    <Button variant="primary" className="w-full py-5">Empezar curso</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="px-4 lg:px-12 py-24 bg-gray-50 border-t border-black">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="aspect-square bg-white border-2 border-black p-6 rotate-3 shadow-[30px_30px_0px_0px_rgba(255,236,0,1)]">
                <div className="w-full h-full bg-gray-200 -rotate-3 border border-black overflow-hidden">
                  <img 
                    src="https://picsum.photos/seed/david/800/800" 
                    alt="Coach David Marcus"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 bg-accent p-10 rotate-[-2deg] border-2 border-black hidden sm:block">
                <p className="text-6xl font-black italic leading-none">25+</p>
                <p className="text-[11px] font-black uppercase tracking-widest mt-2">Años de Liderazgo</p>
              </div>
            </div>

            <div className="space-y-10">
              <div>
                <h2 className="text-5xl font-black uppercase italic tracking-tighter">Conoce al Coach David Marcus</h2>
                <p className="text-sm font-black uppercase tracking-[0.3em] mt-4 text-gray-500">Maestro Entrenador y Fundador, Elite Coach Academy</p>
              </div>
              
              <div className="space-y-8">
                <div className="bg-white p-8 border border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <h4 className="font-black uppercase text-sm italic mb-4">¿Qué impulsa la filosofía de la Academia?</h4>
                  <p className="text-base font-medium leading-relaxed italic text-gray-800">
                    "El entrenamiento trata tanto de la mente como del cuerpo. Fundé Elite Coach Academy para brindar a los profesionales las herramientas tácticas, científicas y psicológicas que necesitan para construir culturas de campeonato."
                  </p>
                </div>
                
                <div className="bg-white p-8 border border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <h4 className="font-black uppercase text-sm italic mb-4">¿En qué se diferencian sus recursos de los demás?</h4>
                  <p className="text-base font-medium leading-relaxed italic text-gray-800">
                    "Cerramos la brecha entre la teoría académica y la realidad del campo. Cada ejercicio, seminario web y manual se prueba en entornos de alta exigencia antes de publicarse aquí."
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-6">
                {[
                  "Certificado por USOC",
                  "Miembro de la NSCA",
                  "3x Campeón Estatal"
                ].map((cert, i) => (
                  <div key={i} className="bg-black text-white px-6 py-3 text-[10px] font-black uppercase tracking-widest flex items-center gap-3">
                    <CheckCircle2 size={14} className="text-accent" /> {cert}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="px-4 lg:px-12 py-24 bg-white border-t border-black">
          <div className="max-w-[1440px] mx-auto">
            <h2 className="text-4xl lg:text-5xl font-black uppercase italic tracking-tighter mb-20 text-center">Testimonios de Coaches</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  name: "Carlos Ruiz",
                  role: "Coach de Fútbol Universitario",
                  text: "Los manuales tácticos han transformado nuestra defensa esta temporada. Son claros, aplicables y muy profundos."
                },
                {
                  name: "Elena Gómez",
                  role: "Directora Técnica de Voleibol",
                  text: "La certificación de liderazgo es de primer nivel. Me ayudó a gestionar mejor la dinámica del equipo bajo presión."
                },
                {
                  name: "Javier Méndez",
                  role: "Entrenador de Alto Rendimiento",
                  text: "Excelente contenido en los seminarios. David realmente sabe cómo cerrar la brecha entre la ciencia y el campo."
                }
              ].map((t, i) => (
                <div key={i} className="bg-white border-2 border-black p-10 relative group hover:bg-accent transition-all duration-300">
                  <div className="flex mb-8 text-black gap-1">
                    {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                  </div>
                  <p className="text-lg font-bold italic mb-10 leading-relaxed">"{t.text}"</p>
                  <div className="border-t border-black pt-8">
                    <p className="text-base font-black uppercase italic">{t.name}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-black transition-colors">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white px-4 lg:px-12 py-24">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
            <div className="space-y-8">
              <div className="leading-none">
                <h2 className="text-4xl font-black uppercase italic tracking-tighter">Revista Head Coach</h2>
                <p className="text-[10px] font-black tracking-[0.3em] uppercase mt-2 opacity-60">Elite Coach Academy</p>
              </div>
              <p className="text-xs font-bold text-gray-400 leading-relaxed max-w-xs uppercase tracking-wider">
                La plataforma líder mundial para la excelencia en el entrenamiento. Proporcionando recursos de alto rendimiento para la próxima generación de líderes deportivos.
              </p>
              <div className="flex gap-4">
                {[Globe, Share2, Mail].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 border border-white/20 flex items-center justify-center hover:bg-accent hover:text-black hover:border-accent transition-all">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-black uppercase tracking-widest mb-10 border-b border-white/10 pb-4">Recursos</h4>
              <ul className="space-y-5 text-[11px] font-black uppercase tracking-widest">
                <li><a href="#" className="hover:text-accent transition-colors">Manuales Digitales</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Guías Tácticas</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Vlogs de Entrenamiento</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Comunidad de Miembros</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-black uppercase tracking-widest mb-10 border-b border-white/10 pb-4">Formación</h4>
              <ul className="space-y-5 text-[11px] font-black uppercase tracking-widest">
                <li><a href="#" className="hover:text-accent transition-colors">Próximos Seminarios</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Cursos de Certificación</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Lecturas Invitadas</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Programa de Becas</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-black uppercase tracking-widest mb-10 border-b border-white/10 pb-4">Contacto</h4>
              <ul className="space-y-6 text-[11px] font-black uppercase tracking-widest">
                <li className="flex items-center gap-4">
                  <Mail size={16} className="text-accent" />
                  <span>support@elitecoach.edu</span>
                </li>
                <li className="flex items-center gap-4">
                  <ArrowRight size={16} className="text-accent" />
                  <span>+1 (555) COACH-ME</span>
                </li>
                <li className="flex items-center gap-4">
                  <ArrowRight size={16} className="text-accent" />
                  <span>Sede en Austin, TX</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">
              © 2024 Elite Coach Academy. Todos los derechos reservados.
            </p>
            <div className="flex gap-10">
              <a href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 hover:text-white transition-colors">Política de Privacidad</a>
              <a href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 hover:text-white transition-colors">Términos de Servicio</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
