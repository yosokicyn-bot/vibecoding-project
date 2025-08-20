import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Alex Johnson",
    title: "CEO, TechCorp",
    content: "Vibecoding transformed our vision into a stunning reality. Their attention to detail and technical expertise is unmatched.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
    delay: 0
  },
  {
    name: "Sarah Chen",
    title: "CTO, InnovateX",
    content: "Outstanding work! The team delivered beyond our expectations with exceptional quality and speed.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b647?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
    delay: 0.2
  },
  {
    name: "Mike Rodriguez",
    title: "Founder, StartupHub",
    content: "Professional, creative, and reliable. Vibecoding is our go-to development partner for all projects.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
    delay: 0.4
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/5 to-transparent"></div>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text" data-testid="testimonials-title">
            What Clients Say
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto" data-testid="testimonials-subtitle">
            Trusted by startups and enterprises worldwide
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: testimonial.delay }}
              viewport={{ once: true }}
              className="glass-effect p-6 rounded-2xl border border-neon-purple/30 card-hover"
              data-testid={`testimonial-card-${index}`}
            >
              <div className="flex items-center mb-4">
                <div className="flex text-neon-purple">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-300 mb-4" data-testid={`testimonial-content-${index}`}>
                "{testimonial.content}"
              </p>
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={`${testimonial.name} testimonial`}
                  className="w-12 h-12 rounded-full mr-4"
                  data-testid={`testimonial-avatar-${index}`}
                />
                <div>
                  <p className="font-bold" data-testid={`testimonial-name-${index}`}>
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-400" data-testid={`testimonial-title-${index}`}>
                    {testimonial.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
