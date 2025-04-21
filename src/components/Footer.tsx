
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-16 py-6 border-t border-gray-200">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} TopicPulse Discover. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 text-sm text-gray-500">
            Powered by AI
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
