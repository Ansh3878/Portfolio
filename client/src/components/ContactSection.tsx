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
    <section id="contact" className="py-24 px-6 section-animate" data-testid="contact-section">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-gradient mb-4 stagger-child" data-testid="contact-title">
            Let's Work Together
          </h2>
          <p className="text-muted max-w-2xl mx-auto stagger-child" data-testid="contact-subtitle">
            Ready to bring your ideas to life? Let's discuss your next project.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-8">
            <div className="stagger-child" data-testid="contact-email">
              <h3 className="text-lg font-medium text-primary mb-2">Email</h3>
              <a href="mailto:anshul.sharma@email.com" className="text-accent hover:text-primary transition-colors">
                anshul.sharma@email.com
              </a>
            </div>
            <div className="stagger-child" data-testid="contact-linkedin">
              <h3 className="text-lg font-medium text-primary mb-2">LinkedIn</h3>
              <a href="https://linkedin.com/in/anshulsharma" className="text-accent hover:text-primary transition-colors">
                linkedin.com/in/anshulsharma
              </a>
            </div>
            <div className="stagger-child" data-testid="contact-phone">
              <h3 className="text-lg font-medium text-primary mb-2">Phone</h3>
              <a href="tel:+1234567890" className="text-accent hover:text-primary transition-colors">
                +1 (234) 567-890
              </a>
            </div>
          </div>

          <div className="minimal-card p-8 rounded-lg stagger-child" data-testid="contact-form-container">
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-4 bg-surface border border-white/10 rounded-lg focus:border-accent focus:outline-none transition-all text-primary placeholder-muted"
                  data-testid="input-name"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-4 bg-surface border border-white/10 rounded-lg focus:border-accent focus:outline-none transition-all text-primary placeholder-muted"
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
                className="w-full p-4 bg-surface border border-white/10 rounded-lg focus:border-accent focus:outline-none transition-all text-primary placeholder-muted"
                data-testid="input-subject"
              />
              <textarea
                rows={5}
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full p-4 bg-surface border border-white/10 rounded-lg focus:border-accent focus:outline-none transition-all resize-none text-primary placeholder-muted"
                data-testid="textarea-message"
              />
              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent/80 text-white py-4 rounded-lg font-medium transition-all duration-300"
                data-testid="button-send-message"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
