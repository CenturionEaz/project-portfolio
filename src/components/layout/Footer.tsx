import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer 
      className="bg-background-secondary py-10 mt-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h2 className="text-2xl font-bold text-accent-blue mb-2">
              Portfolio
            </h2>
            <p className="text-text-secondary max-w-md">
              Data Engineer | Frontend Developer | ML Developer
            </p>
          </div>

          <div className="flex flex-col items-end">
            <div className="flex space-x-4 mb-4">
              <a
                href="https://github.com/CenturionEaz"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-background-accent rounded-full text-text-secondary hover:text-accent-blue transition-colors duration-300"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/pratyush-rai-lpu/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-background-accent rounded-full text-text-secondary hover:text-accent-blue transition-colors duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-background-accent rounded-full text-text-secondary hover:text-accent-blue transition-colors duration-300"
              >
                <Twitter size={20} />
              </a>
              <a
                href="mailto:pratyushrai110@gmail.com"
                className="p-2 bg-background-accent rounded-full text-text-secondary hover:text-accent-blue transition-colors duration-300"
              >
                <Mail size={20} />
              </a>
            </div>
            <p className="text-text-secondary text-sm">
              &copy; {currentYear} Portfolio. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;