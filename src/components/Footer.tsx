
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-16 py-6 border-t border-border bg-secondary/30 text-muted-foreground rounded-t-xl">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs">
            © {new Date().getFullYear()} Drishtikon. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 text-xs">
            Inspired by Perplexity, Ground.news · Powered by AI
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
