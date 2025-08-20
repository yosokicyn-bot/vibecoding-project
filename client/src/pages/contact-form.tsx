import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

const packages = {
  starter: "Starter - $999",
  professional: "Professional - $2,499", 
  enterprise: "Enterprise - $4,999"
};

export default function ContactForm() {
  const [location] = useLocation();
  const [formData, setFormData] = useState({
    fullName: '',
    whatsapp: '',
    email: '',
    selectedPackage: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  // Get package from URL parameters
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const packageParam = urlParams.get('package');
    if (packageParam && packages[packageParam as keyof typeof packages]) {
      setFormData(prev => ({ 
        ...prev, 
        selectedPackage: packages[packageParam as keyof typeof packages] 
      }));
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate form
    if (!formData.fullName || !formData.whatsapp || !formData.email || !formData.selectedPackage) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        toast({
          title: "Success!",
          description: "Your information has been sent successfully.",
        });
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send your information. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-dark text-white flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto px-6"
        >
          <div className="glass-effect p-12 rounded-2xl border border-neon-purple/30">
            <CheckCircle className="w-20 h-20 text-neon-purple mx-auto mb-6" />
            <h1 className="text-4xl font-bold mb-4 neon-text" data-testid="success-title">
              Thank You!
            </h1>
            <p className="text-xl text-gray-300 mb-8" data-testid="success-message">
              We will contact you soon to discuss your project details.
            </p>
            <Link href="/">
              <Button className="bg-gradient-to-r from-neon-purple to-purple-600 hover:from-purple-600 hover:to-neon-purple neon-glow">
                Back to Home
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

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
          <Link href="/packages">
            <Button 
              variant="ghost" 
              className="text-neon-purple hover:text-white hover:bg-neon-purple/20 mr-4"
              data-testid="back-to-packages"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Packages
            </Button>
          </Link>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 neon-text" data-testid="form-title">
            Get <span className="text-neon-purple">Started</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto" data-testid="form-subtitle">
            Fill in your information and we'll contact you to discuss your project
          </p>
        </motion.div>
      </div>

      {/* Form */}
      <div className="container mx-auto px-6 pb-20">
        <div className="max-w-2xl mx-auto">
          {/* Selected Package Display */}
          {formData.selectedPackage && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass-effect p-6 rounded-2xl border border-neon-purple/30 mb-8 text-center"
            >
              <h3 className="text-2xl font-bold text-neon-purple mb-2" data-testid="selected-package">
                Selected Package: {formData.selectedPackage}
              </h3>
              <p className="text-gray-400">
                Great choice! Let us know your details to get started.
              </p>
            </motion.div>
          )}

          <motion.form 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            onSubmit={handleSubmit}
            className="glass-effect p-8 rounded-2xl border border-neon-purple/30"
            data-testid="contact-form"
          >
            <div className="mb-6">
              <Label htmlFor="fullName" className="block text-sm font-medium mb-2 text-gray-300">
                Full Name *
              </Label>
              <Input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-dark-gray border border-neon-purple/30 rounded-lg focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple text-white placeholder-gray-500"
                placeholder="Enter your full name"
                data-testid="input-fullname"
              />
            </div>
            
            <div className="mb-6">
              <Label htmlFor="whatsapp" className="block text-sm font-medium mb-2 text-gray-300">
                WhatsApp Number *
              </Label>
              <Input
                type="tel"
                id="whatsapp"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-dark-gray border border-neon-purple/30 rounded-lg focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple text-white placeholder-gray-500"
                placeholder="e.g., +213671234567"
                data-testid="input-whatsapp"
              />
            </div>
            
            <div className="mb-6">
              <Label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-300">
                Email Address *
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

            <div className="mb-8">
              <Label htmlFor="selectedPackage" className="block text-sm font-medium mb-2 text-gray-300">
                Selected Package *
              </Label>
              <select
                id="selectedPackage"
                name="selectedPackage"
                value={formData.selectedPackage}
                onChange={(e) => setFormData(prev => ({ ...prev, selectedPackage: e.target.value }))}
                className="w-full px-4 py-3 bg-dark-gray border border-neon-purple/30 rounded-lg focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple text-white"
                data-testid="select-package"
              >
                <option value="">Select a package</option>
                <option value="Starter - $999">Starter - $999</option>
                <option value="Professional - $2,499">Professional - $2,499</option>
                <option value="Enterprise - $4,999">Enterprise - $4,999</option>
              </select>
            </div>
            
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-neon-purple to-purple-600 hover:from-purple-600 hover:to-neon-purple text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 neon-glow disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="button-submit"
            >
              {isSubmitting ? "Sending..." : "Send Information"}
            </Button>
          </motion.form>
        </div>
      </div>
    </div>
  );
}