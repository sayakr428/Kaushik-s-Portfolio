import { motion } from 'framer-motion';
import { Section } from './ui/Section';
import { Brain, Network, Zap, LineChart } from 'lucide-react';

const features = [
  {
    icon: <Brain className="w-6 h-6 text-primary" />,
    title: "AI & Machine Learning",
    description: "Developing forecasting systems (ARIMA, LSTM) and AI agents using LangChain & n8n."
  },
  {
    icon: <Network className="w-6 h-6 text-secondary" />,
    title: "Network Automation",
    description: "Automating large-scale network migrations and managing telecom infrastructure."
  },
  {
    icon: <Zap className="w-6 h-6 text-yellow-400" />,
    title: "RAG Systems",
    description: "Building offline RAG knowledge assistants for enterprise efficiency."
  },
  {
    icon: <LineChart className="w-6 h-6 text-green-400" />,
    title: "Data Analytics",
    description: "Transforming complex data into actionable insights for strategic decision making."
  }
];

export const About = () => {
  return (
    <Section id="about" className="bg-charcoal/30">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Engineering Intelligence <br />
            <span className="text-gray-500">at Scale.</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg leading-relaxed mb-6"
          >
            I am a Data Scientist and Automation Engineer with a passion for building intelligent systems that drive efficiency. 
            Currently at <span className="text-white font-medium">Tata Communications</span>, I focus on forecasting models, ML pipelines, and large-scale network automation.
          </motion.p>

          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed"
          >
            My work bridges the gap between data science and DevOps, leveraging tools like React, Python, and Docker to create seamless, full-stack solutions.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
            >
              <div className="mb-4 p-3 bg-white/5 rounded-lg w-fit">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
