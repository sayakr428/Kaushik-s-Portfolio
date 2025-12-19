import { motion } from 'framer-motion';
import { Section } from './ui/Section';
import { Award } from 'lucide-react';

const certs = [
  "Azure AI Fundamentals",
  "AWS Cloud Practitioner",
  "Generative AI Certification",
  "Data Science Specialization"
];

const awards = [
  { title: "Certificate of Excellence", date: "Apr 2025", desc: "For outstanding performance in predictive maintenance project." },
  { title: "Xtra Mile Award", date: "Oct 2025", desc: "Recognized for delivering critical automation ahead of schedule." }
];

export const Certifications = () => {
  return (
    <Section className="">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
           <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
             <Award className="text-primary" /> Certifications
           </h3>
           <div className="space-y-4">
             {certs.map((cert, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, x: -20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className="p-4 bg-white/5 border-l-2 border-primary rounded-r-lg hover:bg-white/10 transition-colors"
               >
                 {cert}
               </motion.div>
             ))}
           </div>
        </div>

        <div>
           <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
             <Award className="text-secondary" /> Awards
           </h3>
           <div className="space-y-4">
             {awards.map((award, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, x: 20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className="p-4 bg-white/5 border-l-2 border-secondary rounded-r-lg hover:bg-white/10 transition-colors"
               >
                 <div className="flex justify-between items-start mb-1">
                    <span className="font-semibold">{award.title}</span>
                    <span className="text-xs text-gray-500 font-mono">{award.date}</span>
                 </div>
                 <p className="text-sm text-gray-400">{award.desc}</p>
               </motion.div>
             ))}
           </div>
        </div>
      </div>
    </Section>
  );
};
