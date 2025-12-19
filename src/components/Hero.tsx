import { motion } from 'framer-motion';
import { HeroBackground } from './canvas/HeroBackground';
import { Section } from './ui/Section';
import { ArrowDown, Github, Linkedin, FileText } from 'lucide-react';

export const Hero = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden bg-dark">
        <HeroBackground />
        
        <Section className="relative z-10 flex flex-col items-center text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-4 px-3 py-1 border border-primary/30 rounded-full bg-primary/5 backdrop-blur-sm"
            >
                <span className="text-primary text-xs font-mono tracking-wider uppercase">Available for new opportunities</span>
            </motion.div>

            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 text-white"
            >
                Koushik Chowdary
            </motion.h1>

            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl md:text-3xl text-primary font-mono mb-8"
            >
                Data Scientist & Automation Engineer
            </motion.h2>

            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-gray-400 max-w-2xl mb-10 text-lg md:text-xl leading-relaxed"
            >
                Building scalable AI systems, automating complex networks, and optimizing future technologies.
                Focusing on <span className="text-white">AI Agents</span>, <span className="text-white">RAG</span>, and <span className="text-white">Telecom Scale</span>.
            </motion.p>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex gap-4"
            >
                <a href="https://drive.google.com/file/d/1sS82u_kMxRBYvk4yBR8c1CjLxuFtNs0u/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-primary hover:text-black transition-all transform hover:scale-105">
                    <FileText size={18} /> Resume
                </a>
                <a href="https://www.linkedin.com/in/koushik-mandepudi-90605321b/" target="_blank" rel="noopener noreferrer" className="p-3 border border-white/20 rounded-full hover:bg-white/10 hover:border-white text-white transition-all">
                    <Linkedin size={20} />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 border border-white/20 rounded-full hover:bg-white/10 hover:border-white text-white transition-all">
                    <Github size={20} />
                </a>
            </motion.div>
        </Section>
        
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 animate-bounce cursor-pointer"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
            <ArrowDown size={24} />
        </motion.div>
    </div>
  )
}
