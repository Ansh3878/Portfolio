export default function Footer() {
  const socialLinks = [
    { icon: '📧', href: 'mailto:anshul.sharma@email.com', testId: 'social-email' },
    { icon: '💼', href: 'https://linkedin.com/in/anshulsharma', testId: 'social-linkedin' },
    { icon: '🐱', href: 'https://github.com/anshulsharma', testId: 'social-github' },
    { icon: '🐦', href: 'https://twitter.com/anshulsharma', testId: 'social-twitter' },
  ];

  return (
    <footer className="py-12 px-6 border-t border-white/10" data-testid="footer">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex justify-center space-x-6 mb-8">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-apple-blue transition-colors text-2xl"
              data-testid={link.testId}
            >
              {link.icon}
            </a>
          ))}
        </div>
        <p className="text-white/50" data-testid="footer-copyright">
          © 2024 Anshul Sharma. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
