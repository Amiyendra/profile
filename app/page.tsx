'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Terminal, Cpu, Network, Code, Database, Globe, Shield, Zap, Server } from 'lucide-react';

const NeuralPortfolio = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20,
        y: (e.clientY / window.innerHeight) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const projects = [
    {
      id: "MOD_01",
      title: "Risk Intelligence Platform",
      role: "Architect",
      tech: ["PyTorch", "GCP", "Knowledge Graph", "Docker"],
      desc: "Real-time ML system processing 10K+ news feeds daily. Uses NLP for entity extraction and graph algorithms to identify investment and regulatory risks.",
      stat: "88% Precision",
      icon: <Shield className="text-purple-400" />
    },
    {
      id: "MOD_02",
      title: "Autonomous Agent Builder",
      role: "Lead Engineer",
      tech: ["LangGraph", "React", "GPT-4", "Claude"],
      desc: "Orchestrated multi-agent workflows for autonomous website generation. Reduced development time from 8 hours to 20 minutes per site.",
      stat: "50+ Prod Apps",
      icon: <Globe className="text-cyan-400" />
    },
    {
      id: "MOD_03",
      title: "Enterprise RAG System",
      role: "Tech Mahindra",
      tech: ["Pinecone", "Qdrant", "Mistral", "FastAPI"],
      desc: "End-to-end RAG architecture with advanced chunking strategies. Improved information retrieval accuracy by 60% across 100K+ documents.",
      stat: "99.5% Uptime",
      icon: <Database className="text-emerald-400" />
    }
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-slate-950 text-cyan-50 font-mono overflow-x-hidden selection:bg-cyan-500 selection:text-black">
      
      {/* Background FX */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <motion.div 
          animate={{ x: mousePosition.x * -2, y: mousePosition.y * -2 }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ x: mousePosition.x * 2, y: mousePosition.y * 2 }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" 
        />
      </div>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6">
        
        {/* NAV */}
        <nav className="flex justify-between items-center py-10 mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-widest flex items-center gap-2"
          >
            <Cpu className="text-cyan-400" size={24} />
            AMIYENDRA<span className="text-slate-600">_SARKAR</span>
          </motion.div>
          <div className="hidden md:flex gap-8 text-xs tracking-widest text-slate-500">
            <span>STATUS: ONLINE</span>
            <span>LOC: BANGALORE</span>
            <span>VER: 2.0.4</span>
          </div>
        </nav>

        {/* HERO SECTION */}
        <div className="min-h-[80vh] flex flex-col justify-center mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-bold border border-cyan-500/30 rounded bg-cyan-950/20 text-cyan-400"
              >
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"/> 
                AI ENGINEER | software_Engineer
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="text-5xl md:text-7xl font-black mb-6 leading-tight"
              >
                BUILDING <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
                  AUTONOMOUS
                </span> <br />
                SYSTEMS
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="text-slate-400 text-lg max-w-lg mb-8 border-l-2 border-slate-800 pl-4"
              >
                Specializing in Agentic AI, RAG Architectures, and production-grade ML pipelines. Transforming chaos into structured intelligence.
              </motion.p>

              <div className="flex gap-4">
                <Button primary icon={<Terminal size={18} />}>ACCESS LOGS</Button>
                <Button icon={<Network size={18} />}>VIEW GRAPH</Button>
              </div>
            </div>

            {/* TERMINAL VISUALIZATION */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="bg-[#0c0c0c] border border-slate-800 rounded-lg p-6 font-mono text-sm shadow-2xl overflow-hidden">
                <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-2">
                  <span className="text-slate-500 text-xs">root@amiyendra-dev:~</span>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  </div>
                </div>
                <div className="space-y-3">
                  <TypingLine text="> init_sequence --target=production" delay={1.5} />
                  <TypingLine text="> loading_module: LangGraph_Agents..." delay={2} color="text-yellow-400" />
                  <TypingLine text="> connecting: Google Cloud Platform..." delay={2.5} color="text-blue-400" />
                  <TypingLine text="> optimizing: Docker_Containers..." delay={3} />
                  <TypingLine text="> deploying_model: LLaMA_FineTuned..." delay={3.5} color="text-purple-400" />
                  <TypingLine text="> status: 99.5% UPTIME ACHIEVED" delay={4.5} color="text-green-400" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        {/* ABOUT / KERNEL INFO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32 items-center">
          
          {/* LEFT COLUMN: THE AI VISUALIZATION */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-full"
          >
            <AttentionReactor />
          </motion.div>

          {/* RIGHT COLUMN: THE TEXT STATS */}
          <div>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Terminal className="text-cyan-400" /> SYSTEM_KERNEL
            </h2>
            
            <div className="space-y-4 font-mono text-sm text-slate-400">
              <div className="flex gap-4 border-b border-slate-800 pb-2">
                <span className="text-cyan-500 w-24 shrink-0">IDENTITY:</span>
                <span>Amiyendra Sarkar</span>
              </div>
              
              <div className="flex gap-4 border-b border-slate-800 pb-2">
                <span className="text-cyan-500 w-24 shrink-0">CURRENT_OP:</span>
                <span>
                  <span className="text-white font-bold">Tech Mahindra</span> [Associate Software Engineer]
                </span>
              </div>
              
              <div className="flex gap-4 border-b border-slate-800 pb-2">
                <span className="text-cyan-500 w-24 shrink-0">MISSION:</span>
                <span>
                  Deployed in Generative AI & ML division. [cite_start]Architecting automation workflows that reduced policy generation time by <span className="text-green-400">93%</span> (4hrs → 15mins)[cite: 21].
                </span>
              </div>

              <div className="flex gap-4 border-b border-slate-800 pb-2">
                <span className="text-cyan-500 w-24 shrink-0">UPTIME:</span>
                [cite_start]<span>1.4+ Years Active Service [cite: 20]</span>
              </div>

              <div className="pt-4">
                <p className="italic text-slate-500 border-l-2 border-cyan-500/30 pl-4">
                  [cite_start]"Passionate about ethical AI, bias mitigation[cite: 44], and bridging the gap between raw data and actionable intelligence."
                </p>
              </div>
            </div>
          </div>
        </div>


        {/* PROJECTS / MODULES SECTION */}
        <div className="mb-32">
          <div className="flex items-end gap-4 mb-12">
            <h2 className="text-4xl font-bold">ACTIVE MODULES</h2>
            <div className="h-px flex-grow bg-slate-800 mb-4" />
            <span className="text-slate-500 font-mono text-sm mb-2">INDEX: 001-003</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group relative bg-slate-900/50 border border-slate-800 p-6 hover:border-cyan-500/50 transition-colors overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                  {project.icon}
                </div>
                
                <div className="font-mono text-xs text-cyan-500 mb-2">{project.id}</div>
                <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                <span className="text-slate-500 text-xs uppercase tracking-wider block mb-4">{project.role}</span>
                
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-300 border border-slate-700">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="border-t border-slate-800 pt-4 flex justify-between items-center text-xs">
                  <span className="text-slate-500">PERFORMANCE:</span>
                  <span className="text-green-400 font-mono">{project.stat}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SKILLS TICKER */}
        <div className="mb-32 border-y border-slate-800 py-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-slate-950 z-10" />
          <div className="flex gap-12 animate-scroll whitespace-nowrap opacity-50 font-black text-6xl text-slate-800 select-none">
            {/* Doubled for seamless loop */}
            {["PYTHON", "PYTORCH", "KUBERNETES", "LANGCHAIN", "DOCKER", "MLOPS", "RAG", "GCP", "PYTHON", "PYTORCH", "KUBERNETES"].map((skill, i) => (
              <span key={i}>{skill}</span>
            ))}
          </div>
        </div>

        {/* FOOTER / CONTACT */}
        <footer className="pb-20 text-center">
          <p className="text-slate-500 mb-6">Ready to deploy intelligence?</p>
          <a href="mailto:amiyendrasarkar130@gmail.com" className="text-2xl font-bold hover:text-cyan-400 transition-colors">
            amiyendrasarkar130@gmail.com
          </a>
        </footer>

      </main>

      <style jsx global>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

// Sub-components
const Button = ({ children, primary, icon }) => (
  <button className={`
    flex items-center gap-2 px-6 py-3 font-bold text-sm tracking-wide transition-all
    ${primary 
      ? 'bg-cyan-500 text-black hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]' 
      : 'bg-transparent border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white'}
  `}>
    {children}
    {icon}
  </button>
);

const TypingLine = ({ text, delay, color = "text-slate-300" }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
    className={`flex items-center gap-3 ${color}`}
  >
    {/* Replaced ">" with "&gt;" to fix the error */}
    <span className="opacity-30 text-[10px]">&gt;</span>
    {text}
  </motion.div>
);

export default NeuralPortfolio;
// ----------------------------------------------------------------
// NEW COMPONENT: THE AI THINKING CORE (Place at bottom of file)
// ----------------------------------------------------------------
const AiThinkingCore = () => {
  return (
    <div className="w-full h-full min-h-[300px] bg-slate-900/50 border border-slate-800 rounded-lg relative overflow-hidden flex items-center justify-center">
      
      {/* 1. Background Grid (The "Latent Space") */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />
      
      {/* 2. The Neural Network (Simulating Self-Attention) */}
      <div className="relative z-10 w-48 h-48">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-cyan-500 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.8)]"
            style={{
              top: `${50 + 35 * Math.sin((i * 2 * Math.PI) / 6)}%`,
              left: `${50 + 35 * Math.cos((i * 2 * Math.PI) / 6)}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2 + Math.random(),
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
        
        {/* Connecting Lines (The "Weights") */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {[...Array(9)].map((_, i) => (
            <motion.line
              key={i}
              x1={`${50 + 35 * Math.cos((i * 2 * Math.PI) / 6)}%`}
              y1={`${50 + 35 * Math.sin((i * 2 * Math.PI) / 6)}%`}
              x2={`${50 + 35 * Math.cos(((i + 2) * 2 * Math.PI) / 6)}%`}
              y2={`${50 + 35 * Math.sin(((i + 2) * 2 * Math.PI) / 6)}%`}
              stroke="rgba(6,182,212,0.4)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ 
                pathLength: [0, 1, 0], 
                opacity: [0, 0.8, 0] 
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "linear",
              }}
            />
          ))}
        </svg>
      </div>

      {/* 3. Central Processor Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
         <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-32 h-32 border border-dashed border-cyan-500/30 rounded-full"
         />
      </div>

      {/* 4. "Generating" Stream at Bottom */}
      <div className="absolute bottom-4 left-4 right-4 font-mono text-[10px] text-cyan-500/70 overflow-hidden whitespace-nowrap">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="flex gap-4"
        >
           <span>PROCESSING_TENSORS...</span>
           <span>OPTIMIZING_WEIGHTS...</span>
           <span>GENERATING_TOKENS...</span>
           <span>CONTEXT_WINDOW_FULL...</span>
           <span>PROCESSING_TENSORS...</span>
           <span>OPTIMIZING_WEIGHTS...</span>
        </motion.div>
      </div>
      
    </div>
  );
};
// ----------------------------------------------------------------
// NEW COMPONENT: TRANSFORMER ARCHITECTURE (Place at bottom of file)
// ----------------------------------------------------------------
const TransformerStack = () => {
  return (
    <div className="w-full h-[400px] flex items-center justify-center relative bg-slate-900/50 border border-slate-800 rounded-lg overflow-hidden perspective-1000">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative flex flex-col items-center gap-8 transform-style-3d rotate-x-12">
        
        {/* TOP LAYER: OUTPUT / PROBABILITY */}
        <div className="relative group">
          <motion.div 
            animate={{ boxShadow: ["0 0 20px rgba(168,85,247,0)", "0 0 40px rgba(168,85,247,0.4)", "0 0 20px rgba(168,85,247,0)"] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-48 h-12 bg-purple-900/40 border border-purple-500/50 rounded flex items-center justify-center relative z-20 backdrop-blur-sm"
          >
            <span className="text-xs font-mono text-purple-200 tracking-widest">NEXT_TOKEN_PRED</span>
          </motion.div>
          {/* Floating Particle (The Output) */}
          <motion.div
            animate={{ y: [20, -40], opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            className="absolute left-1/2 top-0 w-2 h-2 bg-purple-400 rounded-full shadow-lg shadow-purple-500"
          />
        </div>

        {/* CONNECTING ARROWS (Feed Forward) */}
        <div className="h-8 w-px bg-slate-700 relative overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-full h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent" 
          />
        </div>

        {/* MIDDLE LAYER: MULTI-HEAD ATTENTION (The "Transformer" part) */}
        <div className="w-64 h-24 bg-slate-900/80 border border-cyan-500/30 rounded flex items-center justify-center relative overflow-hidden backdrop-blur-md">
           <div className="absolute top-2 left-2 text-[8px] text-cyan-500/60 font-mono">MULTI_HEAD_ATTN</div>
           
           {/* Visualizing Attention Lines */}
           <svg className="absolute inset-0 w-full h-full p-4 pointer-events-none opacity-60">
             <motion.path 
               d="M 20 80 Q 120 20 220 80" 
               fill="none" 
               stroke="#06b6d4" 
               strokeWidth="1"
               animate={{ strokeDasharray: ["0,100", "100,0"], opacity: [0.2, 1, 0.2] }}
               transition={{ duration: 3, repeat: Infinity }}
             />
             <motion.path 
               d="M 20 80 Q 120 40 120 80" 
               fill="none" 
               stroke="#8b5cf6" 
               strokeWidth="1"
               animate={{ strokeDasharray: ["0,100", "100,0"], opacity: [0.2, 1, 0.2] }}
               transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
             />
             <motion.path 
               d="M 220 80 Q 120 40 120 80" 
               fill="none" 
               stroke="#06b6d4" 
               strokeWidth="1"
               animate={{ strokeDasharray: ["0,100", "100,0"], opacity: [0.2, 1, 0.2] }}
               transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
             />
           </svg>

           {/* The "Heads" */}
           <div className="flex gap-8 z-10">
             {[1,2,3].map(i => (
               <div key={i} className="w-3 h-3 bg-cyan-900 border border-cyan-500 rounded-full animate-pulse" />
             ))}
           </div>
        </div>

        {/* CONNECTING ARROWS */}
        <div className="h-8 w-px bg-slate-700 relative overflow-hidden">
           <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-full h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent" 
          />
        </div>

        {/* BOTTOM LAYER: EMBEDDINGS (Input) */}
        <div className="w-56 h-12 bg-slate-800/50 border border-slate-700 rounded flex items-center justify-around px-4 relative">
          <span className="absolute -left-12 text-[10px] text-slate-500 rotate-[-90deg]">EMBEDDINGS</span>
          {/* Tokens entering */}
          {["[CLS]", "USER", "CTX"].map((token, i) => (
             <motion.div 
               key={token}
               initial={{ opacity: 0.5 }}
               animate={{ opacity: 1, scale: [1, 1.1, 1] }}
               transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
               className="px-2 py-1 bg-slate-900 border border-slate-600 rounded text-[10px] text-slate-300 font-mono"
             >
               {token}
             </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};
// ----------------------------------------------------------------
// NEW COMPONENT: THE ATTENTION REACTOR (Place at bottom of file)
// ----------------------------------------------------------------
// ----------------------------------------------------------------
// NEW COMPONENT: THE ATTENTION REACTOR (Matrix Rain / Downward Flow)
// ----------------------------------------------------------------
const AttentionReactor = () => {
  return (
    <div className="w-full h-[400px] flex items-center justify-center relative bg-slate-900/50 border border-slate-800 rounded-lg overflow-hidden group perspective-1000">
      
      {/* 1. Matrix Rain (The "Flow to Bottom") */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Mask to fade in/out at top/bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-transparent to-slate-900/80 z-10" />
        
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute -top-[100%] flex flex-col items-center text-[10px] text-cyan-500/40 font-mono font-bold"
            style={{ 
              left: `${10 + i * 9}%`,
            }}
            animate={{ y: ["0%", "350%"] }} // Moves from top to bottom
            transition={{ 
              duration: 5 + Math.random() * 5, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 5 
            }}
          >
            {/* Vertical Stack of Characters */}
            {("01" + Math.floor(Math.random() * 99) + "_DAT_STREAM").split('').map((char, idx) => (
              <span key={idx} className="my-1">{char}</span>
            ))}
          </motion.div>
        ))}
      </div>

      {/* 2. The Reactor Core (Central Intelligence) */}
      <div className="relative w-64 h-64 flex items-center justify-center z-20">
        
        {/* Outer Rotating Ring */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border border-slate-700/50 rounded-full border-dashed"
        />
        
        {/* Middle Counter-Rotating Ring */}
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 border-2 border-cyan-500/20 rounded-full border-t-cyan-500 border-r-transparent border-b-cyan-500 border-l-transparent"
        />

        {/* Inner Pulsing Ring */}
        <motion.div 
          animate={{ rotate: 180, scale: [0.9, 1.05, 0.9] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-12 border border-purple-500/30 rounded-full"
        >
           <div className="absolute -top-1 left-1/2 w-2 h-2 bg-purple-500 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.8)]" />
        </motion.div>

        {/* The Core (Hidden State) */}
        <div className="w-24 h-24 bg-cyan-950/50 rounded-full backdrop-blur-md border border-cyan-400/30 flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.2)]">
          <Cpu className="text-cyan-400 animate-pulse" size={32} />
        </div>

      </div>

      {/* 3. System Status Labels (Bottom Overlay) */}
      <div className="absolute bottom-4 left-6 z-20 font-mono text-[10px] text-cyan-500/80 space-y-1">
        <div className="flex items-center gap-2">
           <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
           <span>MODEL: TRANSFORMER_V4</span>
        </div>
        <div>FLOW: TENSOR_DOWNSTREAM</div>
      </div>

    </div>
  );
};