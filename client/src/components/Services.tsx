import { motion } from "framer-motion";
import { Code, Smartphone, Palette } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Modern, responsive websites built with React, Vue, and cutting-edge technologies",
    delay: 0
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Cross-platform mobile applications with native performance and beautiful UI",
    delay: 0.2
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Stunning visual designs that prioritize user experience and conversion",
    delay: 0.4
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-dark to-dark-gray">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text" data-testid="services-title">
            Our Services
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto" data-testid="services-subtitle">
            Transforming ideas into digital reality with modern technologies
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: service.delay }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-2xl border border-neon-purple/30 card-hover"
              data-testid={`service-card-${index}`}
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 neon-glow">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2" data-testid={`service-title-${index}`}>
                  {service.title}
                </h3>
                <p className="text-gray-400" data-testid={`service-description-${index}`}>
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
