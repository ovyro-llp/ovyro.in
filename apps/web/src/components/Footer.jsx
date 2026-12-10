import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';

const Footer = () => {



  return (
    <footer className="bg-background text-foreground border-t border-border pt-24 pb-12 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-block mb-6">
              <img src="/logo.jpg" alt="Ovyro" className="h-10 w-auto" />
            </Link>
            <p className="text-base text-muted-foreground leading-relaxed max-w-sm mb-4">
              We craft digital experiences that drive real business results. Strategy, design, and development for forward-thinking brands.
            </p>
            <div className="space-y-1 text-sm text-muted-foreground">
              <p>Email: <a href="mailto:ovyrollp@gmail.com" className="text-foreground hover:underline">ovyrollp@gmail.com</a></p>
              <p>Phone: <a href="tel:7875920111" className="text-foreground hover:underline">7875920111</a></p>
            </div>
          </div>

          {/* Company */}
          <div className="md:col-span-2 md:col-start-7">
            <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-6 block">Company</span>
            <ul className="space-y-4">
              <li>
                <Link to="/testimonials" className="text-sm font-medium hover:text-muted-foreground transition-colors duration-200">
                  Testimonials
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-2">
            <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-6 block">Follow</span>
            <div className="flex flex-col space-y-4">
              <a href="https://www.instagram.com/ovyro.in" target="_blank" rel="noopener noreferrer" className="text-sm font-medium flex items-center gap-3 hover:text-muted-foreground transition-colors duration-200" aria-label="Instagram">
                <Instagram className="w-4 h-4" /> @ovyro.in
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground">
            © 2026 Ovyro. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link to="/privacy-policy" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;