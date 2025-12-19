import { Section } from './ui/Section';
import { SkillsOrbit } from './canvas/SkillsOrbit';
import { motion } from 'framer-motion';

const skillCategories = [
  { name: "Languages", items: ["Python", "JavaScript/TypeScript", "SQL", "Bash"] },
  { name: "Frameworks", items: ["React", "FastAPI", "Flask", "Node.js"] },
  { name: "AI/ML", items: ["TensorFlow", "PyTorch", "Scikit-learn", "LangChain", "OpenAI API"] },
  { name: "DevOps & Cloud", items: ["Docker", "Kubernetes", "AWS", "Azure", "Jenkins", "Git"] },
  { name: "Tools", items: ["Jira", "Postman", "Tableau", "Grafana"] }
];

export const Skills = () => {
  return (
    <Section id="skills" className="relative overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
           <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-8"
          >
            Technical <span className="text-primary">Arsenal</span>
          </motion.h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skillCategories.map((category, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="space-y-2"
              >
                <h3 className="text-lg font-semibold text-white border-l-2 border-primary pl-2">{category.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span key={item} className="text-sm text-gray-400 border border-white/10 px-2 py-1 rounded bg-white/5 hover:bg-white/10 hover:text-primary transition-colors cursor-default">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="h-[400px] lg:h-[500px] w-full flex items-center justify-center order-1 lg:order-2 bg-gradient-radial from-white/5 to-transparent rounded-full opacity-80">
            <SkillsOrbit />
        </div>
      </div>
    </Section>
  );
};
