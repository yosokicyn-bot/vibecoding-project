import { motion } from "framer-motion";
import { Twitter, Github, Linkedin, Dribbble } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 bg-dark border-t border-neon-purple/20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="text-3xl font-bold neon-text mb-4" data-testid="footer-logo">
            Vibecoding
          </div>
          <p className="text-gray-400 mb-6" data-testid="footer-tagline">
            Crafting digital experiences with passion and precision
          </p>
          
          <div className="flex justify-center space-x-6 mb-6">
            <motion.a 
              href="#" 
              whileHover={{ scale: 1.1 }}
              className="text-gray-400 hover:text-neon-purple transition-colors duration-300"
              data-testid="social-twitter"
            >
              <Twitter className="w-6 h-6" />
            </motion.a>
            <motion.a 
              href="#" 
              whileHover={{ scale: 1.1 }}
              className="text-gray-400 hover:text-neon-purple transition-colors duration-300"
              data-testid="social-github"
            >
              <Github className="w-6 h-6" />
            </motion.a>
            <motion.a 
              href="#" 
              whileHover={{ scale: 1.1 }}
              className="text-gray-400 hover:text-neon-purple transition-colors duration-300"
              data-testid="social-linkedin"
            >
              <Linkedin className="w-6 h-6" />
            </motion.a>
            <motion.a 
              href="#" 
              whileHover={{ scale: 1.1 }}
              className="text-gray-400 hover:text-neon-purple transition-colors duration-300"
              data-testid="social-dribbble"
            >
              <Dribbble className="w-6 h-6" />
            </motion.a>
          </div>
          
          <p className="text-gray-500 text-sm" data-testid="footer-copyright">
            &copy; 2024 Vibecoding. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
