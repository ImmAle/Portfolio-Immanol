import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { 
  Moon, Sun, Github, Linkedin, Mail, ExternalLink, 
  Code2, Cpu, Database, Terminal, Layers, Sparkles, User, Send, CheckCircle, AlertCircle
} from 'lucide-react';

// --- TUS PROYECTOS (Con el Cotizador incluido) ---
const projects = [
  {
    title: "Sistema Clínico Multimodal IA",
    desc: "Plataforma de pre-diagnóstico que analiza Rayos X y datos de espirometría utilizando modelos Gemini y GPT-4o. Desarrollado con FastAPI y Python.",
    tags: ["Python", "FastAPI", "GenAI", "OpenCV"],
    link: "https://github.com/ImmAle/Sistema_TriajeIA_Clinica_PruebaTesis", // Pon aquí tu link real
    category: "Inteligencia Artificial"
  },
  {
    title: "Cotizador & Tarifario Clínico",
    desc: "Aplicación de escritorio para la gestión centralizada de tarifas médicas. Permite calcular costos, generar presupuestos instantáneos y exportar cotizaciones formales a PDF.",
    tags: ["Python", "CustomTkinter", "SQLite", "ReportLab"],
    link: "https://github.com/ImmAle/CotizadorRamazinni", // Pon aquí tu link real
    category: "Desktop App"
  },
  {
    title: "Automatización Documental",
    desc: "Scripts de Python para la generación automática de certificados y cartas formales a partir de plantillas Word para uso administrativo.",
    tags: ["Python", "Automation", "Pandas"],
    link: "https://github.com/ImmAle/automatizacion-documentos-ClinicaRamazinniHuacho", // Pon aquí tu link real
    category: "Scripting"
  }
];

// --- STACK (Nivel Practicante/Junior) ---
const skills = [
  { name: "Python & AI Logic", level: 75, icon: <Cpu /> }, 
  { name: "React + Vite", level: 60, icon: <Code2 /> },    
  { name: "SQL & Data", level: 60, icon: <Database /> },   
  { name: "Backend Architecture", level: 40, icon: <Terminal /> }, 
];

// --- COMPONENTE DE FORMULARIO DE CONTACTO ---
const ContactForm = ({ darkMode }) => {
  const form = useRef();
  const [status, setStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    // ¡IMPORTANTE! Reemplaza estos valores con los de tu cuenta de EmailJS
    emailjs.sendForm('service_2l5q3f7', 'template_yzxjwqh', form.current, 'AOgdge0049kCKWtlO')
      .then((result) => {
          setStatus('success');
          form.current.reset();
          setTimeout(() => setStatus(null), 5000);
      }, (error) => {
          console.log(error.text);
          setStatus('error');
      });
  };

  return (
    <section id="contact" className={`py-24 relative overflow-hidden ${darkMode ? 'bg-dark-900' : 'bg-slate-50'}`}>
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className={`text-3xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Contáctame
          </h2>
          <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            ¿Interesado en colaborar? Envíame un mensaje directo.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`p-8 md:p-10 rounded-3xl border shadow-2xl backdrop-blur-sm
            ${darkMode ? 'bg-dark-800/50 border-white/10' : 'bg-white border-slate-200'}`}
        >
          <form ref={form} onSubmit={sendEmail} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Nombre</label>
                <input 
                  type="text" name="user_name" required
                  className={`w-full px-4 py-3 rounded-xl outline-none transition-all border
                    ${darkMode ? 'bg-dark-900 border-white/10 focus:border-primary/50 text-white placeholder-slate-600' : 'bg-slate-50 border-slate-300 focus:border-primary text-slate-900 placeholder-slate-400'}`}
                  placeholder="Tu nombre"
                />
              </div>
              <div className="space-y-2">
                <label className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Email</label>
                <input 
                  type="email" name="user_email" required
                  className={`w-full px-4 py-3 rounded-xl outline-none transition-all border
                    ${darkMode ? 'bg-dark-900 border-white/10 focus:border-primary/50 text-white placeholder-slate-600' : 'bg-slate-50 border-slate-300 focus:border-primary text-slate-900 placeholder-slate-400'}`}
                  placeholder="ejemplo@correo.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Mensaje</label>
              <textarea 
                name="message" rows="4" required
                className={`w-full px-4 py-3 rounded-xl outline-none transition-all border resize-none
                  ${darkMode ? 'bg-dark-900 border-white/10 focus:border-primary/50 text-white placeholder-slate-600' : 'bg-slate-50 border-slate-300 focus:border-primary text-slate-900 placeholder-slate-400'}`}
                placeholder="¿En qué proyecto estás trabajando?"
              ></textarea>
            </div>

            <button 
              type="submit" disabled={status === 'sending' || status === 'success'}
              className={`w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2
                ${status === 'success' ? 'bg-green-600' : 'bg-gradient-to-r from-primary-dark to-primary hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.01] active:scale-[0.99]'}`}
            >
              {status === 'sending' ? <span className="animate-pulse">Enviando...</span> : status === 'success' ? <>Mensaje Enviado <CheckCircle size={20}/></> : <>Enviar Mensaje <Send size={18} /></>}
            </button>
            
            {status === 'error' && (
              <p className="text-red-400 text-sm text-center mt-2 flex items-center justify-center gap-2">
                <AlertCircle size={16} /> Hubo un error. Revisa la consola o intenta más tarde.
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-dark-900 text-slate-200' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* NAVBAR */}
      <nav className={`fixed w-full z-50 transition-colors duration-300 border-b ${darkMode ? 'bg-dark-900/80 border-white/5 backdrop-blur-lg' : 'bg-white/80 border-slate-200 backdrop-blur-md'}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-dark via-primary to-primary-glow cursor-default">
            Immanol Alvarado<span className="text-primary">.</span>
          </motion.div>
          <div className="flex items-center gap-6">
            <a href="#projects" className={`text-sm font-medium transition-colors ${darkMode ? 'hover:text-primary-glow' : 'hover:text-primary-dark'}`}>Proyectos</a>
            <a href="#contact" className={`text-sm font-medium transition-colors ${darkMode ? 'hover:text-primary-glow' : 'hover:text-primary-dark'}`}>Contacto</a>
            <button onClick={() => setDarkMode(!darkMode)} className={`p-2 rounded-full transition-colors border ${darkMode ? 'bg-white/5 border-white/5 hover:bg-white/10' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-primary-dark'}`}>
              {darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        
        {/* HERO */}
        <section className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden">
          <div className={`absolute top-20 left-1/4 w-96 h-96 rounded-full blur-[100px] animate-pulse-slow ${darkMode ? 'bg-primary-dark/30' : 'bg-primary/10'}`}></div>
          <div className={`absolute bottom-20 right-1/4 w-96 h-96 rounded-full blur-[100px] animate-pulse-slow ${darkMode ? 'bg-accent-cyan/10' : 'bg-primary-dark/5'}`} style={{animationDelay: '2s'}}></div>

          <div className="relative z-10 text-center max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium mb-6 ${darkMode ? 'border-primary/30 bg-primary/10 text-primary-glow' : 'border-primary/20 bg-primary/5 text-primary-dark'}`}>
                <Sparkles size={14} /> Practicante de Ingeniería de Software & AI
              </div>
              <h1 className={`text-5xl md:text-7xl font-extrabold tracking-tight mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Desarrollando soluciones <br /> <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-dark via-primary to-accent-cyan">inteligentes y escalables</span>
              </h1>
              <p className={`text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Apasionado por la intersección entre el desarrollo web y la Inteligencia Artificial. Busco aplicar mis conocimientos en Python y React para crear impacto real.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#projects" className="px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-semibold shadow-lg shadow-primary/25 transition-all">Ver mis Proyectos</motion.a>
                <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="https://github.com/ImmAle" target="_blank" className={`px-8 py-3 border rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${darkMode ? 'border-white/10 hover:bg-white/5 text-white' : 'border-slate-300 hover:bg-slate-100 text-slate-800'}`}>
                  <Github size={20} /> GitHub
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PROYECTOS (Corrección: Ahora son enlaces clicables) */}
        <section id="projects" className="py-24 max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Proyectos Académicos y Personales</h2>
              <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Aplicando teoría en práctica real</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.a // <--- CAMBIO: Usamos 'motion.a' en lugar de 'div'
                key={i}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`group relative border rounded-2xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer block
                  ${darkMode ? 'bg-dark-800 border-white/5 hover:border-primary/50' : 'bg-white border-slate-200 hover:border-primary/50'}`}
              >
                <div className="p-8 h-full flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <Layers className="text-primary" size={24} />
                    <ExternalLink className={`transition-colors size-5 ${darkMode ? 'text-slate-500 group-hover:text-white' : 'text-slate-400 group-hover:text-slate-900'}`} />
                  </div>
                  <h3 className={`text-xl font-bold mb-3 transition-colors ${darkMode ? 'text-slate-100 group-hover:text-primary-glow' : 'text-slate-800 group-hover:text-primary-dark'}`}>{project.title}</h3>
                  <p className={`text-sm mb-6 leading-relaxed flex-grow ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className={`text-xs font-medium px-2 py-1 rounded ${darkMode ? 'text-primary-glow bg-primary/10' : 'text-primary-dark bg-primary/5 border border-primary/10'}`}>{tag}</span>
                    ))}
                  </div>
                </div>
                {/* Efecto Hover */}
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* STACK */}
        <section id="stack" className={`py-24 border-y ${darkMode ? 'bg-dark-800/30 border-white/5' : 'bg-slate-100/50 border-slate-200'}`}>
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2">
              <h2 className={`text-3xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Habilidades en Desarrollo</h2>
              <p className={`mb-8 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Mi enfoque actual está en fortalecer mis bases en ingeniería de software mientras exploro las capacidades de la IA generativa.</p>
              <div className="space-y-6">
                {skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span className={`flex items-center gap-2 ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}><span className="text-primary">{skill.icon}</span> {skill.name}</span>
                      <span className="text-primary font-bold">{skill.level}%</span>
                    </div>
                    <div className={`h-2 rounded-full overflow-hidden border ${darkMode ? 'bg-dark-900 border-white/5' : 'bg-slate-200 border-slate-300'}`}>
                      <motion.div initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} transition={{ duration: 1.5, ease: "easeOut" }} className="h-full bg-gradient-to-r from-primary-dark to-primary" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center relative">
               <div className={`absolute inset-0 blur-[80px] rounded-full animate-pulse-slow ${darkMode ? 'bg-primary/20' : 'bg-primary/10'}`}></div>
               <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className={`relative z-10 p-8 rounded-3xl shadow-2xl border ${darkMode ? 'bg-dark-900 border-white/10' : 'bg-white border-slate-200'}`}>
                 <User size={80} className="text-primary" />
               </motion.div>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <ContactForm darkMode={darkMode} />

      </main>

      {/* FOOTER */}
      <footer className={`py-8 border-t text-center transition-colors ${darkMode ? 'bg-dark-900 border-white/5 text-slate-500' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
        <div className="flex justify-center gap-6 mb-4">
          <a href="https://github.com/ImmAle" target='_blank' className={`p-2 rounded-full transition-all ${darkMode ? 'bg-white/5 hover:bg-primary/20 hover:text-primary-glow' : 'bg-slate-200 hover:bg-primary/10 hover:text-primary-dark'}`}><Github size={20} /></a>
        </div>
        <p className="text-sm">© 2026 Immanol - Portafolio de Practicante</p>
      </footer>
    </div>
  );
}