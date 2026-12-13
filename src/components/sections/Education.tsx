import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Education = () => {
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
    <section id="education" className="py-20 bg-background-secondary">
      <div className="section-container">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUpVariants}
          custom={0}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Education</h2>
          <div className="w-24 h-1 bg-accent-blue mx-auto mb-6"></div>
          <p className="text-text-secondary max-w-3xl mx-auto">
            My academic journey has equipped me with strong foundations in computer science and specialized knowledge in emerging technologies.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <motion.div
              className="relative pl-8 pb-8 border-l-2 border-background-accent"
              variants={fadeInUpVariants}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="absolute w-4 h-4 bg-accent-blue rounded-full -left-[9px] top-0"></div>
              <div className="bg-background-primary p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <GraduationCap size={24} className="text-accent-blue mr-3" />
                  <div>
                    <h3 className="text-xl font-bold">B.Tech in Computer Science</h3>
                    <p className="text-accent-blue">Lovely Professional University</p>
                  </div>
                  <span className="ml-auto text-text-secondary">2022 - prsent</span>
                </div>
                <div className="space-y-4">
                  <p className="text-text-secondary">
                  Specialized in Computer Science with a minor in Machine Learning, focusing on intelligent systems and emerging technologies.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-accent-blue/10 text-accent-blue rounded-full text-sm">Machine Learning</span>
                    <span className="px-3 py-1 bg-accent-blue/10 text-accent-blue rounded-full text-sm">Web development</span>
                    <span className="px-3 py-1 bg-accent-blue/10 text-accent-blue rounded-full text-sm">DSA</span>
                    <span className="px-3 py-1 bg-accent-blue/10 text-accent-blue rounded-full text-sm">Computer Vision</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="relative pl-8 pb-8 border-l-2 border-background-accent"
              variants={fadeInUpVariants}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="absolute w-4 h-4 bg-accent-purple rounded-full -left-[9px] top-0"></div>
              <div className="bg-background-primary p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <GraduationCap size={24} className="text-accent-purple mr-3" />
                  <div>
                    <h3 className="text-xl font-bold">Higher Secondary Education</h3>
                    <p className="text-accent-purple">Patanjali Rishikul</p>
                  </div>
                  <span className="ml-auto text-text-secondary">2020 - 2022</span>
                </div>
                <div className="space-y-4">
                  <p className="text-text-secondary">
                  Completed higher secondary education with focus on science and mathematics,Participated in various academic and extracurricular activities.
                  </p>
                  {/* <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-accent-purple/10 text-accent-purple rounded-full text-sm">Algorithms</span>
                    <span className="px-3 py-1 bg-accent-purple/10 text-accent-purple rounded-full text-sm">Data Structures</span>
                    <span className="px-3 py-1 bg-accent-purple/10 text-accent-purple rounded-full text-sm">Software Engineering</span>
                    <span className="px-3 py-1 bg-accent-purple/10 text-accent-purple rounded-full text-sm">Mathematics</span>
                  </div> */}
                </div>
              </div>
            </motion.div>

            {/* <motion.div
              className="relative pl-8 border-l-2 border-background-accent"
              variants={fadeInUpVariants}
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="absolute w-4 h-4 bg-accent-green rounded-full -left-[9px] top-0"></div>
              <div className="bg-background-primary p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <GraduationCap size={24} className="text-accent-green mr-3" />
                  <div>
                    <h3 className="text-xl font-bold">Advanced Certifications</h3>
                    <p className="text-accent-green">Various Institutions</p>
                  </div>
                  <span className="ml-auto text-text-secondary">2018 - Present</span>
                </div>
                <div className="space-y-4">
                  <p className="text-text-secondary">
                    Continuously expanding knowledge through professional certifications in emerging technologies and methodologies.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-accent-green/10 text-accent-green rounded-full text-sm">Cloud Computing</span>
                    <span className="px-3 py-1 bg-accent-green/10 text-accent-green rounded-full text-sm">Blockchain</span>
                    <span className="px-3 py-1 bg-accent-green/10 text-accent-green rounded-full text-sm">DevOps</span>
                    <span className="px-3 py-1 bg-accent-green/10 text-accent-green rounded-full text-sm">AI/ML</span>
                  </div>
                </div>
              </div>
            </motion.div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;