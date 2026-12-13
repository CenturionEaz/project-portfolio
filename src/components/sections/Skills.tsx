import { motion } from 'framer-motion';
import {
  Code, Database, Server, Braces, BrainCircuit, Cog,
  RepeatIcon as ReactIcon, FileType, Palette, Box, TestTube,
  Code as NodeJs, Server as FastifyIcon, Database as MongoIcon,
  Table, GitGraph as GraphQl, Phone as Python, Brain, Cpu,
  BarChart as ChartBar, MessageSquare, Camera, Gauge, Network,
  Shield, Wallet, Blocks, FileCode, Coins, Container, GitBranch,
  Cloud, FileText, Activity, Terminal, Wrench
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      name: 'Frontend',
      icon: <Code size={32} />,
      color: 'text-accent-blue',
      bgColor: 'bg-accent-blue',
      skills: [
        { name: 'React/Next.js', icon: <ReactIcon size={20} /> },
        { name: 'TypeScript', icon: <FileType size={20} /> },
        { name: 'Tailwind CSS', icon: <Palette size={20} /> },
        { name: 'Redux/Zustand', icon: <Box size={20} /> },
      ],
    },
    {
      name: 'Backend',
      icon: <Server size={32} />,
      color: 'text-accent-green',
      bgColor: 'bg-accent-green',
      skills: [
        { name: 'Node.js', icon: <NodeJs size={20} /> },
        { name: 'Express/Fastify', icon: <FastifyIcon size={20} /> },
        { name: 'MongoDB', icon: <MongoIcon size={20} /> },
      ],
    },
    {
      name: 'Data Science',
      icon: <ChartBar size={32} />,
      color: 'text-indigo-500',
      bgColor: 'bg-indigo-500',
      skills: [
        { name: 'Python', icon: <Python size={20} /> },
        { name: 'Pandas/Numpy', icon: <Database size={20} /> },
        { name: 'Data Cleaning', icon: <Activity size={20} /> },
        { name: 'Visualization (Matplotlib/Seaborn)', icon: <ChartBar size={20} /> },
      ],
    },
    {
      name: 'AI & Machine Learning',
      icon: <BrainCircuit size={32} />,
      color: 'text-accent-purple',
      bgColor: 'bg-accent-purple',
      skills: [
        { name: 'TensorFlow', icon: <Brain size={20} /> },
        { name: 'PyTorch', icon: <Cpu size={20} /> },
        { name: 'Scikit-learn', icon: <ChartBar size={20} /> },
        { name: 'NLP', icon: <MessageSquare size={20} /> },
        { name: 'Computer Vision', icon: <Camera size={20} /> },
        { name: 'Deep Learning', icon: <Network size={20} /> },
        { name: 'ML Ops', icon: <Gauge size={20} /> },
      ],
    },
    {
      name: 'DevOps',
      icon: <Cog size={32} />,
      color: 'text-[#00C7B7]',
      bgColor: 'bg-[#00C7B7]',
      skills: [
        { name: 'Docker/K8s', icon: <Container size={20} /> },
        { name: 'CI/CD', icon: <GitBranch size={20} /> },
        { name: 'AWS/GCP', icon: <Cloud size={20} /> },
      ],
    },
    {
      name: 'Tools & Platforms',
      icon: <Wrench size={32} />,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500',
      skills: [
        { name: 'Git/GitHub', icon: <GitBranch size={20} /> },
        { name: 'Jupyter Notebooks', icon: <FileText size={20} /> },
        { name: 'Postman', icon: <MessageSquare size={20} /> },
        { name: 'Linux/CLI', icon: <Terminal size={20} /> },
      ],
    },
  ];

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 * i,
        duration: 0.5
      }
    })
  };

  return (
    <section id="skills" className="py-20">
      <div className="section-container">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUpVariants}
          custom={0}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Skills</h2>
          <div className="w-24 h-1 bg-accent-blue mx-auto mb-6"></div>
          <p className="text-text-secondary max-w-3xl mx-auto">
            I've developed expertise across multiple domains, focusing on creating elegant solutions to complex problems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              className="bg-background-secondary rounded-lg p-6 shadow-md"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUpVariants}
              custom={categoryIndex + 1}
            >
              <div className="flex flex-col items-center mb-6">
                <div className={`relative w-20 h-20 ${category.bgColor}/10 rounded-full flex items-center justify-center mb-4 group`}>
                  <motion.div
                    className={`absolute inset-0 ${category.bgColor}/20 rounded-full`}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0.2, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <div className={category.color}>
                    {category.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold">{category.name}</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    className={`flex items-center p-2 rounded-lg ${category.bgColor}/5 hover:${category.bgColor}/10 transition-colors duration-300 group cursor-default`}
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className={`mr-2 ${category.color}`}>
                      {skill.icon}
                    </div>
                    <span className="text-sm font-medium group-hover:text-text-primary transition-colors duration-300">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
