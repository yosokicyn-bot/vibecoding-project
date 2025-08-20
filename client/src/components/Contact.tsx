import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      setIsSubmitting(false);
      return;
    }

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. We'll get back to you soon.",
      });
      
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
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
            Get In Touch
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto" data-testid="contact-subtitle">
            Ready to start your next project? Let's create something amazing together
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.form 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="glass-effect p-8 rounded-2xl border border-neon-purple/30"
            data-testid="contact-form"
          >
            <div className="mb-6">
              <Label htmlFor="name" className="block text-sm font-medium mb-2 text-gray-300">
                Name
              </Label>
              <Input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-dark-gray border border-neon-purple/30 rounded-lg focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple text-white placeholder-gray-500"
                placeholder="Your Name"
                data-testid="input-name"
              />
            </div>
            
            <div className="mb-6">
              <Label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-300">
                Email
              </Label>
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-dark-gray border border-neon-purple/30 rounded-lg focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple text-white placeholder-gray-500"
                placeholder="your.email@example.com"
                data-testid="input-email"
              />
            </div>
            
            <div className="mb-6">
              <Label htmlFor="message" className="block text-sm font-medium mb-2 text-gray-300">
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-dark-gray border border-neon-purple/30 rounded-lg focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple text-white placeholder-gray-500 resize-none"
                placeholder="Tell us about your project..."
                data-testid="input-message"
              />
            </div>
            
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-neon-purple to-purple-600 hover:from-purple-600 hover:to-neon-purple text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 neon-glow disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="button-submit"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
