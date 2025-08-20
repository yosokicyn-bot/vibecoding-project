import { motion } from "framer-motion";
import { Check, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";

const packages = [
  {
    name: "Starter",
    price: "$999",
    description: "Perfect for small businesses and startups",
    features: [
      "Responsive Website Design",
      "5 Pages Included",
      "Basic SEO Optimization",
      "Mobile Optimization",
      "Contact Form Integration",
      "1 Month Support"
    ],
    popular: false,
    delay: 0
  },
  {
    name: "Professional",
    price: "$2,499",
    description: "Ideal for growing businesses",
    features: [
      "Custom Website Development",
      "Up to 15 Pages",
      "Advanced SEO & Analytics",
      "CMS Integration",
      "E-commerce Functionality",
      "Social Media Integration",
      "3 Months Support",
      "Performance Optimization"
    ],
    popular: true,
    delay: 0.2
  },
  {
    name: "Enterprise",
    price: "$4,999",
    description: "Complete solution for large businesses",
    features: [
      "Full-Stack Web Application",
      "Unlimited Pages",
      "Custom API Development",
      "Database Design & Setup",
      "User Authentication System",
      "Admin Dashboard",
      "Third-party Integrations",
      "6 Months Support",
      "Priority Updates"
    ],
    popular: false,
    delay: 0.4
  }
];

export default function Packages() {
  const [, setLocation] = useLocation();

  const handleContactUs = (packageName: string) => {
    // Navigate to contact form with package pre-selected
    const packageKey = packageName.toLowerCase().split(' ')[0]; // starter, professional, enterprise
    setLocation(`/contact-form?package=${packageKey}`);
  };

  return (
    <div className="min-h-screen bg-dark text-white">
      {/* Header */}
      <div className="container mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center mb-8"
        >
          <Link href="/">
            <Button 
              variant="ghost" 
              className="text-neon-purple hover:text-white hover:bg-neon-purple/20 mr-4"
              data-testid="back-to-home"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 neon-text" data-testid="packages-title">
            Choose Your <span className="text-neon-purple">Package</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto" data-testid="packages-subtitle">
            Select the perfect development package for your project needs. All packages include modern design, responsive layouts, and professional code quality.
          </p>
        </motion.div>
      </div>

      {/* Packages Grid */}
      <div className="container mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div 
              key={pkg.name}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: pkg.delay }}
              className={`glass-effect p-8 rounded-2xl border ${
                pkg.popular 
                  ? 'border-neon-purple border-2 neon-glow' 
                  : 'border-neon-purple/30'
              } card-hover relative`}
              data-testid={`package-card-${index}`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-neon-purple to-purple-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2" data-testid={`package-name-${index}`}>
                  {pkg.name}
                </h3>
                <div className="text-4xl font-bold text-neon-purple mb-2" data-testid={`package-price-${index}`}>
                  {pkg.price}
                </div>
                <p className="text-gray-400" data-testid={`package-description-${index}`}>
                  {pkg.description}
                </p>
              </div>
              
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li 
                    key={featureIndex} 
                    className="flex items-center text-gray-300"
                    data-testid={`package-feature-${index}-${featureIndex}`}
                  >
                    <Check className="w-5 h-5 text-neon-purple mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Button
                onClick={() => handleContactUs(pkg.name)}
                className={`w-full py-3 rounded-lg font-bold text-lg transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-neon-purple to-purple-600 hover:from-purple-600 hover:to-neon-purple neon-glow'
                    : 'bg-transparent border-2 border-neon-purple text-neon-purple hover:bg-neon-purple hover:text-white'
                }`}
                data-testid={`package-button-${index}`}
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-b from-dark-gray to-dark">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text" data-testid="contact-title">
              Ready to Start?
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto" data-testid="contact-subtitle">
              Contact us to discuss your project and get a custom quote
            </p>
          </motion.div>

          <div className="max-w-2xl mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-2xl border border-neon-purple/30"
            >
              <h3 className="text-2xl font-bold mb-4">Let's Discuss Your Project</h3>
              <p className="text-gray-400 mb-6">
                Get in touch with our team to discuss your requirements and receive a personalized quote.
              </p>
              <div className="space-y-4">
                <p className="text-lg">
                  <span className="text-neon-purple font-bold">Email:</span> hello@vibecoding.com
                </p>
                <p className="text-lg">
                  <span className="text-neon-purple font-bold">Phone:</span> +1 (555) 123-4567
                </p>
                <p className="text-lg">
                  <span className="text-neon-purple font-bold">Response Time:</span> Within 24 hours
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}