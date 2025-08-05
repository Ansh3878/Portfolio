export default function Footer() {
  const socialLinks = [
    { name: 'Email', href: 'mailto:anshul.sharma@email.com', testId: 'social-email' },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/anshulsharma', testId: 'social-linkedin' },
    { name: 'GitHub', href: 'https://github.com/anshulsharma', testId: 'social-github' },
    { name: 'Twitter', href: 'https://twitter.com/anshulsharma', testId: 'social-twitter' },
  ];

  return (
    <footer className="py-16 px-6 border-t border-white/5" data-testid="footer">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0">
            <div className="text-xl font-semibold text-gradient mb-2">Anshul Sharma</div>
            <p className="text-muted text-sm">Full Stack Developer</p>
          </div>
          
          <div className="flex space-x-8">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent transition-colors text-sm font-medium"
                data-testid={link.testId}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-muted text-sm" data-testid="footer-copyright">
            © 2024 Anshul Sharma. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
