import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    toast({
      title: "Message sent!",
      description: "Thank you for your message. I'll get back to you soon!",
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 px-6 section-fade-in" data-testid="contact-section">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-8 text-gradient" data-testid="contact-title">
          Let's Work Together
        </h2>
        <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto" data-testid="contact-subtitle">
          Ready to bring your ideas to life? Let's discuss your next project and create something amazing together.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="glass-morphism p-8 rounded-2xl hover-lift" data-testid="contact-email">
            <div className="text-4xl mb-4">📧</div>
            <h3 className="text-xl font-bold mb-2 text-apple-blue">Email Me</h3>
            <p className="text-white/70">anshul.sharma@email.com</p>
          </div>
          <div className="glass-morphism p-8 rounded-2xl hover-lift" data-testid="contact-linkedin">
            <div className="text-4xl mb-4">💼</div>
            <h3 className="text-xl font-bold mb-2 text-apple-blue">LinkedIn</h3>
            <p className="text-white/70">linkedin.com/in/anshulsharma</p>
          </div>
        </div>

        <div className="glass-morphism p-8 rounded-2xl max-w-2xl mx-auto" data-testid="contact-form-container">
          <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-apple-blue focus:outline-none transition-colors text-white placeholder-white/50"
                data-testid="input-name"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-apple-blue focus:outline-none transition-colors text-white placeholder-white/50"
                data-testid="input-email"
              />
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-apple-blue focus:outline-none transition-colors text-white placeholder-white/50"
              data-testid="input-subject"
            />
            <textarea
              rows={5}
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-apple-blue focus:outline-none transition-colors resize-none text-white placeholder-white/50"
              data-testid="textarea-message"
            />
            <button
              type="submit"
              className="w-full bg-apple-blue hover:bg-apple-blue/80 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
              data-testid="button-send-message"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
