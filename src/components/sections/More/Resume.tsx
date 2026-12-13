// import { motion } from 'framer-motion';
// import { Download, Briefcase, GraduationCap, Code, Award } from 'lucide-react';

// const Resume = () => {
//   const fadeInUpVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: (i: number) => ({ 
//       opacity: 1, 
//       y: 0,
//       transition: { 
//         delay: 0.1 * i,
//         duration: 0.5
//       }
//     })
//   };

//   return (
//     <motion.div
//       initial="hidden"
//       animate="visible"
//       exit={{ opacity: 0 }}
//       className="max-w-4xl mx-auto"
//     >
//       <motion.div 
//         className="flex justify-between items-center mb-10"
//         variants={fadeInUpVariants}
//         custom={0}
//       >
//         <h2 className="text-2xl font-bold">My Resume</h2>
//         <a 
//           href="#" 
//           className="px-4 py-2 bg-accent-blue text-black font-medium rounded-full hover:bg-opacity-80 transition-all duration-300 flex items-center"
//         >
//           <Download size={18} className="mr-2" />
//           Download PDF
//         </a>
//       </motion.div>

//       <div className="space-y-10">
//         {/* Work Experience */}
//         <motion.section variants={fadeInUpVariants} custom={1}>
//           <div className="flex items-center mb-6">
//             <Briefcase size={24} className="text-accent-blue mr-2" />
//             <h3 className="text-xl font-bold">Work Experience</h3>
//           </div>
          
//           <div className="space-y-6">
//             <div className="relative pl-8 pb-6 border-l-2 border-background-accent">
//               <div className="absolute w-4 h-4 bg-accent-blue rounded-full -left-[9px] top-0"></div>
//               <div className="bg-background-secondary p-4 rounded-lg">
//                 <div className="flex justify-between flex-wrap">
//                   <h4 className="font-bold text-lg">Senior Frontend Developer</h4>
//                   <span className="text-accent-blue">2022 - Present</span>
//                 </div>
//                 <p className="text-text-primary mb-2">TechCorp, Inc.</p>
//                 <p className="text-text-secondary">
//                   Led the development of responsive web applications using React and TypeScript. Implemented state management solutions and optimized performance for complex UI rendering.
//                 </p>
//                 <div className="mt-3 flex flex-wrap">
//                   <span className="tech-tag bg-accent-blue/10 text-accent-blue">React</span>
//                   <span className="tech-tag bg-accent-blue/10 text-accent-blue">TypeScript</span>
//                   <span className="tech-tag bg-accent-blue/10 text-accent-blue">Redux</span>
//                   <span className="tech-tag bg-accent-blue/10 text-accent-blue">Webpack</span>
//                 </div>
//               </div>
//             </div>
            
//             <div className="relative pl-8 pb-6 border-l-2 border-background-accent">
//               <div className="absolute w-4 h-4 bg-accent-purple rounded-full -left-[9px] top-0"></div>
//               <div className="bg-background-secondary p-4 rounded-lg">
//                 <div className="flex justify-between flex-wrap">
//                   <h4 className="font-bold text-lg">ML Engineer</h4>
//                   <span className="text-accent-purple">2020 - 2022</span>
//                 </div>
//                 <p className="text-text-primary mb-2">DataWise Solutions</p>
//                 <p className="text-text-secondary">
//                   Developed and deployed machine learning models for predictive analytics. Built data pipelines and performed feature engineering to improve model accuracy.
//                 </p>
//                 <div className="mt-3 flex flex-wrap">
//                   <span className="tech-tag bg-accent-purple/10 text-accent-purple">Python</span>
//                   <span className="tech-tag bg-accent-purple/10 text-accent-purple">TensorFlow</span>
//                   <span className="tech-tag bg-accent-purple/10 text-accent-purple">Scikit-learn</span>
//                   <span className="tech-tag bg-accent-purple/10 text-accent-purple">Docker</span>
//                 </div>
//               </div>
//             </div>
            
//             <div className="relative pl-8 border-l-2 border-background-accent">
//               <div className="absolute w-4 h-4 bg-accent-green rounded-full -left-[9px] top-0"></div>
//               <div className="bg-background-secondary p-4 rounded-lg">
//                 <div className="flex justify-between flex-wrap">
//                   <h4 className="font-bold text-lg">Frontend Developer</h4>
//                   <span className="text-accent-green">2018 - 2020</span>
//                 </div>
//                 <p className="text-text-primary mb-2">WebSolutions Ltd.</p>
//                 <p className="text-text-secondary">
//                   Designed and developed responsive user interfaces for clients across various industries. Collaborated with UX designers to implement pixel-perfect designs.
//                 </p>
//                 <div className="mt-3 flex flex-wrap">
//                   <span className="tech-tag bg-accent-green/10 text-accent-green">JavaScript</span>
//                   <span className="tech-tag bg-accent-green/10 text-accent-green">HTML/CSS</span>
//                   <span className="tech-tag bg-accent-green/10 text-accent-green">Vue.js</span>
//                   <span className="tech-tag bg-accent-green/10 text-accent-green">SCSS</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </motion.section>
        
//         {/* Education */}
//         <motion.section variants={fadeInUpVariants} custom={2}>
//           <div className="flex items-center mb-6">
//             <GraduationCap size={24} className="text-accent-blue mr-2" />
//             <h3 className="text-xl font-bold">Education</h3>
//           </div>
          
//           <div className="space-y-6">
//             <div className="relative pl-8 pb-6 border-l-2 border-background-accent">
//               <div className="absolute w-4 h-4 bg-accent-blue rounded-full -left-[9px] top-0"></div>
//               <div className="bg-background-secondary p-4 rounded-lg">
//                 <div className="flex justify-between flex-wrap">
//                   <h4 className="font-bold text-lg">M.S. in Computer Science</h4>
//                   <span className="text-accent-blue">2016 - 2018</span>
//                 </div>
//                 <p className="text-text-primary mb-2">Stanford University</p>
//                 <p className="text-text-secondary">
//                   Specialized in Artificial Intelligence and Machine Learning. Thesis on "Deep Learning Approaches for Natural Language Processing".
//                 </p>
//               </div>
//             </div>
            
//             <div className="relative pl-8 border-l-2 border-background-accent">
//               <div className="absolute w-4 h-4 bg-accent-purple rounded-full -left-[9px] top-0"></div>
//               <div className="bg-background-secondary p-4 rounded-lg">
//                 <div className="flex justify-between flex-wrap">
//                   <h4 className="font-bold text-lg">B.S. in Computer Science</h4>
//                   <span className="text-accent-purple">2012 - 2016</span>
//                 </div>
//                 <p className="text-text-primary mb-2">MIT</p>
//                 <p className="text-text-secondary">
//                   Focused on Software Engineering and Data Structures. Minor in Mathematics.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </motion.section>
        
//         {/* Skills */}
//         <motion.section variants={fadeInUpVariants} custom={3}>
//           <div className="flex items-center mb-6">
//             <Code size={24} className="text-accent-blue mr-2" />
//             <h3 className="text-xl font-bold">Technical Skills</h3>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="bg-background-secondary p-4 rounded-lg">
//               <h4 className="font-bold mb-3">Programming Languages</h4>
//               <div className="flex flex-wrap">
//                 <span className="tech-tag bg-accent-blue/10 text-accent-blue">JavaScript</span>
//                 <span className="tech-tag bg-accent-blue/10 text-accent-blue">TypeScript</span>
//                 <span className="tech-tag bg-accent-blue/10 text-accent-blue">Python</span>
//                 <span className="tech-tag bg-accent-blue/10 text-accent-blue">Java</span>
//                 <span className="tech-tag bg-accent-blue/10 text-accent-blue">Solidity</span>
//                 <span className="tech-tag bg-accent-blue/10 text-accent-blue">C++</span>
//               </div>
//             </div>
            
//             <div className="bg-background-secondary p-4 rounded-lg">
//               <h4 className="font-bold mb-3">Frameworks & Libraries</h4>
//               <div className="flex flex-wrap">
//                 <span className="tech-tag bg-accent-purple/10 text-accent-purple">React</span>
//                 <span className="tech-tag bg-accent-purple/10 text-accent-purple">Vue.js</span>
//                 <span className="tech-tag bg-accent-purple/10 text-accent-purple">Node.js</span>
//                 <span className="tech-tag bg-accent-purple/10 text-accent-purple">Express</span>
//                 <span className="tech-tag bg-accent-purple/10 text-accent-purple">TensorFlow</span>
//                 <span className="tech-tag bg-accent-purple/10 text-accent-purple">PyTorch</span>
//               </div>
//             </div>
            
//             <div className="bg-background-secondary p-4 rounded-lg">
//               <h4 className="font-bold mb-3">Tools & Technologies</h4>
//               <div className="flex flex-wrap">
//                 <span className="tech-tag bg-accent-green/10 text-accent-green">Git</span>
//                 <span className="tech-tag bg-accent-green/10 text-accent-green">Docker</span>
//                 <span className="tech-tag bg-accent-green/10 text-accent-green">AWS</span>
//                 <span className="tech-tag bg-accent-green/10 text-accent-green">Google Cloud</span>
//                 <span className="tech-tag bg-accent-green/10 text-accent-green">MongoDB</span>
//                 <span className="tech-tag bg-accent-green/10 text-accent-green">PostgreSQL</span>
//               </div>
//             </div>
            
//             <div className="bg-background-secondary p-4 rounded-lg">
//               <h4 className="font-bold mb-3">Other Skills</h4>
//               <div className="flex flex-wrap">
//                 <span className="tech-tag bg-accent-red/10 text-accent-red">UX/UI Design</span>
//                 <span className="tech-tag bg-accent-red/10 text-accent-red">Agile/Scrum</span>
//                 <span className="tech-tag bg-accent-red/10 text-accent-red">CI/CD</span>
//                 <span className="tech-tag bg-accent-red/10 text-accent-red">Technical Writing</span>
//                 <span className="tech-tag bg-accent-red/10 text-accent-red">Mentoring</span>
//                 <span className="tech-tag bg-accent-red/10 text-accent-red">Public Speaking</span>
//               </div>
//             </div>
//           </div>
//         </motion.section>
        
//         {/* Awards */}
//         <motion.section variants={fadeInUpVariants} custom={4}>
//           <div className="flex items-center mb-6">
//             <Award size={24} className="text-accent-blue mr-2" />
//             <h3 className="text-xl font-bold">Awards & Achievements</h3>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="bg-background-secondary p-4 rounded-lg">
//               <h4 className="font-bold">Best Web Application Award</h4>
//               <p className="text-text-secondary">AngelHack Hackathon, 2021</p>
//             </div>
            
//             <div className="bg-background-secondary p-4 rounded-lg">
//               <h4 className="font-bold">1st Place - ML Competition</h4>
//               <p className="text-text-secondary">Kaggle Challenge, 2020</p>
//             </div>
            
//             <div className="bg-background-secondary p-4 rounded-lg">
//               <h4 className="font-bold">Open Source Contributor</h4>
//               <p className="text-text-secondary">React Community, 2019-Present</p>
//             </div>
            
//             <div className="bg-background-secondary p-4 rounded-lg">
//               <h4 className="font-bold">Technology Innovator Award</h4>
//               <p className="text-text-secondary">TechCorp Annual Awards, 2022</p>
//             </div>
//           </div>
//         </motion.section>
//       </div>
//     </motion.div>
//   );
// };

// export default Resume;