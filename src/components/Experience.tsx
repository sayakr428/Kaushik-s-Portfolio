import { motion } from 'framer-motion';
import { Section } from './ui/Section';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    company: "Tata Communications",
    role: "Data Scientist & Automation Engineer",
    period: "July 2023 – Present",
    description: [
      "Developed forecasting systems using ARIMA, LSTM, and TimeGPT.",
      "Built and deployed ML pipelines and ensembles.",
      "Created AI agents using LangChain and n8n for workflow automation.",
      "Implemented offline RAG systems for secure knowledge retrieval.",
      "Managed large-scale network migrations and automation platforms."
    ]
  }
];

export const Experience = () => {
  return (
    <Section id="experience" className="bg-charcoal/30">
        <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3"
        >
            <Briefcase className="text-primary" /> Professional Experience
        </motion.h2>

        <div className="relative border-l border-white/20 ml-3 md:ml-6 space-y-12">
            {experiences.map((exp, index) => (
                <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="ml-6 md:ml-12 relative"
                >
                    <span className="absolute -left-[31px] md:-left-[55px] top-1 h-4 w-4 rounded-full bg-primary border-4 border-dark" />
                    
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4 mb-4 text-gray-400">
                        <span className="text-primary font-medium">{exp.company}</span>
                        <span className="hidden md:block">•</span>
                        <span className="text-sm font-mono">{exp.period}</span>
                    </div>

                    <ul className="space-y-2 list-disc list-outside ml-4 text-gray-400">
                        {exp.description.map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                </motion.div>
            ))}
        </div>
    </Section>
  );
};
