import { motion } from 'framer-motion';
import { Code, Database, Lightbulb, Layers } from 'lucide-react';

const About = () => {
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

  const profileImage = "src/components/sections/Myimg.jpg";

  return (
    <section id="about" className="py-20 bg-background-secondary">
      <div className="section-container">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUpVariants}
          custom={0}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-24 h-1 bg-accent-blue mx-auto mb-6"></div>
          <p className="text-text-secondary max-w-3xl mx-auto">
            I'm a passionate developer with expertise across multiple domains, focusing on creating elegant solutions to complex problems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            className="relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUpVariants}
            custom={1}
          >
            <div className="relative w-64 h-64 mx-auto">
              <motion.div 
                className="absolute inset-0 rounded-full bg-accent-blue/20"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.2, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div 
                className="absolute inset-0 rounded-full bg-accent-purple/20"
                animate={{
                  scale: [1.2, 1, 1.2],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              />
              <img 
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover rounded-full border-4 border-accent-blue relative z-10"
              />
              <motion.div
                className="absolute -inset-1 rounded-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-green opacity-30 z-0"
                animate={{
                  rotate: 360
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            </div>
          </motion.div>

          <motion.div
            className="bg-background-accent rounded-lg p-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUpVariants}
            custom={2}
          >
            <h3 className="text-2xl font-bold mb-4">Who I Am</h3>
            <p className="text-text-secondary mb-4">
            I'm a third-year B.Tech Computer Science and Engineering (CSE) student at Lovely Professional University (LPU), 
            as well as a versatile developer who loves to learn and experiment with new technologies.  
            With a strong background in computer science, 
            I've developed expertise in Data Science, Frontend development, Machine learning, AI.
            </p>
            <p className="text-text-secondary">
              My approach combines technical excellence with creative problem-solving. 
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            className="bg-background-primary p-6 rounded-lg text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUpVariants}
            custom={3}
          >
            <div className="w-16 h-16 bg-accent-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Code size={32} className="text-accent-blue" />
            </div>
            <h3 className="text-xl font-bold mb-2">Data Science</h3>
            <p className="text-text-secondary">
              Extracting meaningful insights and patterns from complex data to drive impact.
            </p>
          </motion.div>

          <motion.div
            className="bg-background-primary p-6 rounded-lg text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUpVariants}
            custom={4}
          >
            <div className="w-16 h-16 bg-accent-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Database size={32} className="text-accent-purple" />
            </div>
            <h3 className="text-xl font-bold mb-2">Machine Learning</h3>
            <p className="text-text-secondary">
              Building intelligent systems that learn from data to make smarter decisions.
            </p>
          </motion.div>

          <motion.div
            className="bg-background-primary p-6 rounded-lg text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUpVariants}
            custom={5}
          >
            <div className="w-16 h-16 bg-accent-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lightbulb size={32} className="text-accent-green" />
            </div>
            <h3 className="text-xl font-bold mb-2">MERN Developer</h3>
            <p className="text-text-secondary">
              Creating beautiful, responsive interfaces with modern technologies and frameworks.
            </p>
          </motion.div>

          <motion.div
            className="bg-background-primary p-6 rounded-lg text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeInUpVariants}
            custom={6}
          >
            <div className="w-16 h-16 bg-accent-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Layers size={32} className="text-accent-red" />
            </div>
            <h3 className="text-xl font-bold mb-2">Devops</h3>
            <p className="text-text-secondary">
              Automating and streamlining development and operations for faster, reliable delivery.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;