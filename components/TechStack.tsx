
import React from 'react';
import { motion } from 'framer-motion';

interface Tool {
  name: string;
  iconUrl: string;
  hideLabel?: boolean;
}

const tools: Tool[] = [
  // Productivity & PM
  { name: 'Jira', iconUrl: '/images/tools/jira.svg' },
  { name: 'Trello', iconUrl: '/images/tools/trello.svg' },
  { name: 'Slack', iconUrl: '/images/tools/slack-icon.svg' },
  { name: 'Microsoft 365', iconUrl: '/images/tools/microsoft-icon.svg' },
  { name: 'Google Workspace', iconUrl: '/images/tools/google-workspace.svg', hideLabel: true },
  { name: 'Miro', iconUrl: '/images/tools/miro.svg' },
  
  // Product & design review
  { name: 'Figma', iconUrl: '/images/tools/figma.svg' },

  // AI Platforms (Sequential)
  { name: 'ChatGPT', iconUrl: '/images/tools/openai-icon.svg' },
  { name: 'Claude', iconUrl: '/images/tools/claude.svg' },
  { name: 'Perplexity', iconUrl: '/images/tools/perplexity.svg' },
  { name: 'Google AI Studio', iconUrl: '/images/tools/googlegemini.svg' },
  
  // Automation
  { name: 'n8n', iconUrl: '/images/tools/n8n.svg' },
];

interface TechStackProps {
  t: {
    title: string;
  };
}

const TechStack: React.FC<TechStackProps> = ({ t }) => {
  return (
    <section className="py-12 md:py-16 bg-transparent border-t border-gray-100 dark:border-gray-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 mb-8 md:mb-10 text-center">
        <h2 className="text-base md:text-lg text-gray-500 dark:text-gray-400 font-medium tracking-wide font-outfit">{t.title}</h2>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-6 md:gap-x-12">
          {tools.map((tool, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="flex items-center gap-2.5 opacity-70 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300 cursor-default select-none group"
            >
              <img 
                src={tool.iconUrl} 
                alt={tool.hideLabel ? tool.name : ""} 
                width="32"
                height="32"
                loading="lazy"
                decoding="async"
                className="h-6 md:h-8 w-auto object-contain transition-transform group-hover:scale-110" 
              />
              {!tool.hideLabel && (
                <span className="text-sm md:text-base font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap font-inter">
                  {tool.name}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
