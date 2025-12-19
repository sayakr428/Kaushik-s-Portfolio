import { Section } from './ui/Section';
import { Canvas, useThree } from '@react-three/fiber';
import { ProjectCard } from './canvas/ProjectCard';
import { motion } from 'framer-motion';
import { Code, Layers } from 'lucide-react';

// Full Project Data
const allProjects = [
  {
    id: 'ptt',
    title: "Predictive Traffic Trigger (PTT)",
    category: "AI & Forecasting",
    description: "Advanced Time-Series Forecasting & Anomaly Detection Platform designed to forecast Ethernet and ILL backbone traffic.",
    details: [
      "Built multiple forecasting models: ARIMA, SARIMAX, FB-Prophet, XGBoost, LSTM, TimeGPT.",
      "Designed ensemble architectures: Boosting Ensemble & 3-Layer Stacking.",
      "Implemented multi-method anomaly detection (Z-Score, Isolation Forest).",
      "Performed customer traffic segmentation using K-Means and DBSCAN."
    ],
    tech: ["Python", "XGBoost", "LSTM", "TimeGPT", "Pandas"],
    impact: "Deployed production-grade AI platform for proactive operational triggers."
  },
  {
    id: 'rag',
    title: "Local RAG Knowledge Assistant",
    category: "Generative AI",
    description: "Offline Enterprise Retrieval-Augmented AI System for secure, domain-specific question answering.",
    details: [
      "Indexed enterprise data using ChromaDB, FAISS, Pinecone.",
      "Built high-precision embedding pipelines with mxbai and Ollama.",
      "Integrated local LLMs via Ollama (mistral, phi3, llama3).",
      "Delivered interactive Streamlit chat UI."
    ],
    tech: ["LangChain", "Ollama", "ChromaDB", "Streamlit"],
    impact: "Zero cloud dependency secure knowledge retrieval."
  },
  {
    id: 'agentic',
    title: "Agentic Workflow Automation",
    category: "AI Agents",
    description: "AI Agent + n8n-Driven Operational Automation Chatbot that autonomously executes workflows.",
    details: [
      "Built AI agents with reasoning loops (ReAct / Tool Calling).",
      "Integrated n8n for orchestration of complex workflows.",
      "Enabled agent to trigger scripts, fetch data, and generate reports."
    ],
    tech: ["n8n", "Python", "OpenAI", "Webhooks"],
    impact: "Operational co-pilot reducing human intervention."
  },
  {
    id: 'dora',
    title: "DORA – Route Assistant",
    category: "Network Automation",
    description: "Network Provisioning & Capacity Planning Accelerator consolidating fragmented metadata.",
    details: [
      "Unified routing, topology, and metadata views.",
      "Reduced dependency on multiple internal tools.",
      "Improved provisioning efficiency and reduced manual touchpoints."
    ],
    tech: ["Python", "FastAPI", "Streamlit", "NetworkX"],
    impact: "Accelerated customer provisioning and capacity upgrades."
  },
  {
    id: 'network-analytics',
    title: "Network Utilization Analytics",
    category: "Analytics",
    description: "Router-Level Traffic Intelligence & Congestion Detection system.",
    details: [
      "Extracted time-series utilization data from Grafana.",
      "Analyzed peak traffic, trends, and threshold breaches.",
      "Identified congestion risks and abnormal traffic behavior."
    ],
    tech: ["Python", "Selenium", "Grafana", "Analytics"],
    impact: "Proactive capacity planning and congestion detection."
  },
  {
    id: 'kpi-auto',
    title: "ILL & GVPN KPI Automation",
    category: "Automation",
    description: "Automated end-to-end extraction and processing of utilization KPIs from Cacti.",
    details: [
      "Automated CSV extraction using Selenium.",
      "Processed large-scale link data with Pandas.",
      "Reduced processing time from 3 mins to 6 seconds per link."
    ],
    tech: ["Python", "Selenium", "Pandas", "Cacti"],
    impact: "Massive reduction in manual effort (3m -> 6s)."
  },
  {
    id: 'optimus',
    title: "Optimus Automation",
    category: "Automation",
    description: "Bulk Order Creation & Customer Onboarding Engine.",
    details: [
      "Automated order creation using Selenium.",
      "Validated and processed bulk Excel inputs.",
      "Tracked real-time order status and exceptions."
    ],
    tech: ["Python", "Selenium", "Excel", "Email Auto"],
    impact: "Streamlined bulk order creation workflows."
  },
  {
    id: 'ethernet',
    title: "Ethernet Flap Automation",
    category: "Network Ops",
    description: "Network Flap Correlation & RCA System for Ethernet rings.",
    details: [
      "Captured interface up/down events across routers.",
      "Correlated overlapping downtime across Ethernet rings.",
      "Applied analytics to extract RCA insights."
    ],
    tech: ["Python", "Netmiko", "Paramiko"],
    impact: "Improved root-cause analysis accuracy."
  },
  {
    id: 'topology',
    title: "Interactive Topology Viewer",
    category: "Visualization",
    description: "Static, Backend-Free Network Visualization Tool.",
    details: [
      "Rendered nodes, links, and attributes from Excel data.",
      "Enabled engineers to quickly explore topology relationships.",
      "Improved visibility of network structure."
    ],
    tech: ["HTML", "JavaScript", "Excel"],
    impact: "Backend-free network visualization."
  }
];

// Top 3 for 3D View
const featuredProjects = allProjects.slice(0, 3);
const otherProjects = allProjects.slice(3);

function ProjectGroup() {
    const { viewport } = useThree();
    const isMobile = viewport.width < 10; 

    return (
        <group>
            {/* Center Project (PTT) */}
            <ProjectCard 
                position={isMobile ? [0, 3.8, 0] : [0, 0, 0.5]} 
                project={featuredProjects[0]} 
            />
            {/* Left Project (RAG) */}
            <ProjectCard 
                position={isMobile ? [0, 0, 0] : [-4, 0, -0.5]} 
                project={featuredProjects[1]} 
            />
            {/* Right Project (Agentic) */}
            <ProjectCard 
                position={isMobile ? [0, -3.8, 0] : [4, 0, -0.5]} 
                project={featuredProjects[2]} 
            />
        </group>
    )
}

const ProjectListItem = ({ project, index }: { project: typeof allProjects[0], index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors group"
  >
    <div className="flex justify-between items-start mb-4">
      <div>
        <span className="text-xs font-mono text-primary mb-2 block">{project.category}</span>
        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
      </div>
      <div className="p-2 bg-white/5 rounded-full text-gray-400">
        <Layers size={18} />
      </div>
    </div>
    
    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
      {project.description}
    </p>

    <div className="mb-4 space-y-2">
      <h4 className="text-xs font-semibold text-gray-300 uppercase tracking-wider">Key Work</h4>
      <ul className="list-disc list-inside text-xs text-gray-500 space-y-1">
        {project.details.slice(0, 3).map((d, i) => (
          <li key={i} className="truncate">{d}</li>
        ))}
      </ul>
    </div>

    <div className="flex flex-wrap gap-2 mt-auto">
      {project.tech.map((t) => (
        <span key={t} className="text-xs bg-black/30 px-2 py-1 rounded text-secondary border border-white/5">
          {t}
        </span>
      ))}
    </div>
  </motion.div>
);

export const Projects = () => {
  return (
    <Section id="projects" className="min-h-screen flex flex-col py-20">
        <div className="text-center mb-12">
            <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-4"
            >
                Featured <span className="text-primary">Projects</span>
            </motion.h2>
            <p className="text-gray-400">Explore my top engineering achievements in 3D</p>
        </div>

        {/* 3D Section */}
        <div className="w-full h-[600px] md:h-[500px] mb-20 relative">
            <Canvas camera={{ position: [0, 0, 9], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <ProjectGroup />
            </Canvas>
            <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
                 <p className="text-xs text-gray-600 uppercase tracking-widest">Interactive 3D Cards</p>
            </div>
        </div>

        {/* More Projects Grid */}
        <div className="space-y-8">
            <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-2xl font-bold flex items-center gap-2"
            >
                <Code className="text-secondary" /> More Projects
            </motion.h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherProjects.map((project, index) => (
                    <ProjectListItem key={project.id} project={project} index={index} />
                ))}
            </div>
        </div>
    </Section>
  );
};
