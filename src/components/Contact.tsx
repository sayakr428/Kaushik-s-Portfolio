import { motion } from 'framer-motion';
import { Section } from './ui/Section';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

export const Contact = () => {
  return (
    <Section id="contact" className="bg-charcoal/30">
        <div className="max-w-3xl mx-auto text-center">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-6"
            >
                Let's <span className="text-primary">Connect</span>
            </motion.h2>
            
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-gray-400 mb-12 text-lg"
            >
                Open to discussing new opportunities in AI, Automation, and Data Science.
            </motion.p>

            <div className="grid md:grid-cols-2 gap-6">
                <motion.a 
                    href="mailto:Koushikm2000@gmail.com" 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center p-8 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
                >
                    <Mail className="w-8 h-8 text-primary mb-4" />
                    <span className="text-gray-300">Email Me</span>
                    <span className="font-medium mt-1">Koushikm2000@gmail.com</span>
                </motion.a>

                <motion.a 
                    href="tel:+919573548806" 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="flex flex-col items-center p-8 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
                >
                    <Phone className="w-8 h-8 text-secondary mb-4" />
                    <span className="text-gray-300">Call Me</span>
                    <span className="font-medium mt-1">+91 95735 48806</span>
                </motion.a>
            </div>

            <div className="flex justify-center gap-6 mt-12">
                <a href="https://www.linkedin.com/in/koushik-mandepudi-90605321b/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={24} /></a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Github size={24} /></a>
            </div>
            
            <footer className="mt-20 text-xs text-gray-600">
                <p>© {new Date().getFullYear()} Koushik Chowdary. Built with React, Three.js & Tailwind.</p>
            </footer>
        </div>
    </Section>
  );
};
