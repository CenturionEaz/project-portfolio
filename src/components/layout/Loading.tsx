import { motion } from 'framer-motion';
import { Code } from 'lucide-react';

const Loading = () => {
  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-background-primary z-50"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { duration: 0.5, delay: 0.2 }
      }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ 
          scale: 1, 
          opacity: 1,
          transition: { 
            duration: 0.5,
            ease: "easeOut"
          }
        }}
        exit={{ 
          scale: 1.2, 
          opacity: 0,
          transition: { 
            duration: 0.3,
            ease: "easeIn"
          }
        }}
        className="flex flex-col items-center"
      >
        <motion.div
          animate={{ 
            rotate: 360,
            transition: { 
              duration: 2, 
              repeat: Infinity, 
              ease: "linear" 
            }
          }}
          className="text-accent-blue mb-4"
        >
          <Code size={64} />
        </motion.div>
        
        <motion.h1 
          className="text-2xl font-bold mb-6 text-text-primary"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 1,
            transition: { 
              delay: 0.3, 
              duration: 0.5 
            }
          }}
        >
          Loading Portfolio
        </motion.h1>
        
        <motion.div
          className="w-48 h-1 bg-background-accent rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 1,
            transition: { delay: 0.5 }
          }}
        >
          <motion.div
            className="h-full bg-accent-blue"
            initial={{ width: 0 }}
            animate={{ 
              width: "100%",
              transition: { 
                duration: 2,
                ease: "easeInOut"
              }
            }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Loading;