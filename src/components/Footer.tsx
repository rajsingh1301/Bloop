import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Github, BookOpen } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: 'https://www.instagram.com/rajsingh._1000/', label: 'Instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/mayank-raj-b1b949339/', label: 'LinkedIn' },

    { icon: Github, href: 'https://github.com/rajsingh1301', label: 'GitHub' },
  ];

  return (
    <footer className="bg-white/10 dark:bg-black/20 backdrop-blur-md border-t border-white/10 dark:border-gray-700/30">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center">
          {/* Logo */}
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 dark:from-purple-600 dark:to-blue-600 rounded-lg shadow-lg">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
              Bloop
            </span>
          </div>
          
          {/* Description */}
          <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto">
            Sharing knowledge and inspiring creativity through thoughtful articles and engaging content.
          </p>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-8">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                className="p-3 bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-full text-gray-600 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-900/30 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-200 border border-white/10 dark:border-gray-700/30"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="h-5 w-5" />
              </motion.a>
            ))}
          </div>
          
          {/* Copyright */}
          <div className="border-t border-white/10 dark:border-gray-700/30 pt-8">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              © 2025 Bloop. All rights reserved. Made with ❤️ for passionate readers.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;