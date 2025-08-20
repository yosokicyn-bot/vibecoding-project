import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Phone, Mail, Calendar, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { Contact } from "@shared/schema";

export default function Dashboard() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  useEffect(() => {
    // Check if already authenticated
    const isAuth = localStorage.getItem('dashboard_auth') === 'true';
    setAuthenticated(isAuth);
    if (isAuth) {
      fetchContacts();
    } else {
      setLoading(false);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check - change "vibecoding2024" to your preferred password
    if (password === 'vibecoding2024') {
      setAuthenticated(true);
      localStorage.setItem('dashboard_auth', 'true');
      fetchContacts();
    } else {
      alert('Incorrect password');
    }
  };

  const fetchContacts = async () => {
    try {
      const response = await fetch('/api/contacts');
      const data = await response.json();
      setContacts(data.contacts || []);
    } catch (error) {
      console.error('Failed to fetch contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: Date | null) => {
    if (!dateString) return 'Unknown';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const openWhatsApp = (whatsapp: string, name: string, packageName: string) => {
    const message = `Hello ${name}! Thank you for your interest in our ${packageName}. How can we help you with your project?`;
    const whatsappLink = `https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappLink, '_blank');
  };

  // Show login form if not authenticated
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-dark text-white flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-md w-full mx-auto px-6"
        >
          <div className="glass-effect p-8 rounded-2xl border border-neon-purple/30 text-center">
            <h1 className="text-3xl font-bold mb-6 neon-text" data-testid="login-title">
              Access Dashboard
            </h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-dark-gray border border-neon-purple/30 rounded-lg focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple text-white placeholder-gray-500"
                data-testid="password-input"
              />
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-neon-purple to-purple-600 hover:from-purple-600 hover:to-neon-purple"
                data-testid="login-button"
              >
                Access Dashboard
              </Button>
            </form>
            <p className="text-sm text-gray-400 mt-4">
              This dashboard is protected to keep client information secure
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-dark text-white flex items-center justify-center">
        <div className="text-2xl">Loading client inquiries...</div>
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
          className="flex items-center justify-between mb-8"
        >
          <Link href="/">
            <Button 
              variant="ghost" 
              className="text-neon-purple hover:text-white hover:bg-neon-purple/20"
              data-testid="back-to-home"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          
          <Button 
            onClick={fetchContacts}
            className="bg-gradient-to-r from-neon-purple to-purple-600 hover:from-purple-600 hover:to-neon-purple"
            data-testid="refresh-contacts"
          >
            Refresh
          </Button>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 neon-text" data-testid="dashboard-title">
            Client <span className="text-neon-purple">Inquiries</span>
          </h1>
          <p className="text-xl text-gray-400" data-testid="dashboard-subtitle">
            {contacts.length} total inquiries received
          </p>
        </motion.div>
      </div>

      {/* Contacts List */}
      <div className="container mx-auto px-6 pb-20">
        {contacts.length === 0 ? (
          <div className="text-center text-gray-400 text-xl">
            No client inquiries yet. Share your website to start receiving leads!
          </div>
        ) : (
          <div className="space-y-6">
            {contacts.map((contact, index) => (
              <motion.div 
                key={contact.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-effect p-6 rounded-2xl border border-neon-purple/30"
                data-testid={`contact-card-${index}`}
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-neon-purple" data-testid={`contact-name-${index}`}>
                      {contact.fullName}
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-center text-gray-300">
                        <Package className="w-5 h-5 mr-3 text-neon-purple" />
                        <span data-testid={`contact-package-${index}`}>{contact.selectedPackage}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-300">
                        <Phone className="w-5 h-5 mr-3 text-neon-purple" />
                        <span data-testid={`contact-whatsapp-${index}`}>{contact.whatsapp}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-300">
                        <Mail className="w-5 h-5 mr-3 text-neon-purple" />
                        <span data-testid={`contact-email-${index}`}>{contact.email}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-300">
                        <Calendar className="w-5 h-5 mr-3 text-neon-purple" />
                        <span data-testid={`contact-date-${index}`}>{formatDate(contact.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col justify-center space-y-3">
                    <Button
                      onClick={() => openWhatsApp(contact.whatsapp, contact.fullName, contact.selectedPackage)}
                      className="bg-green-600 hover:bg-green-700 text-white"
                      data-testid={`whatsapp-button-${index}`}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Contact via WhatsApp
                    </Button>
                    
                    <Button
                      onClick={() => window.open(`mailto:${contact.email}?subject=Your ${contact.selectedPackage} Inquiry&body=Hello ${contact.fullName},%0D%0A%0D%0AThank you for your interest in our ${contact.selectedPackage}!`, '_blank')}
                      variant="outline"
                      className="border-neon-purple text-neon-purple hover:bg-neon-purple hover:text-white"
                      data-testid={`email-button-${index}`}
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Send Email
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}