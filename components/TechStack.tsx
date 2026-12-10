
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
    <section className="py-14 md:py-16 border-t border-line dark:border-gray-800">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 mb-8 md:mb-10">
        <h2 className="text-sm font-semibold text-[#5B5F66] dark:text-gray-400">{t.title}</h2>
      </div>

      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-6 md:gap-x-12">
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
                className="h-6 md:h-8 w-auto object-contain transition-transform group-hover:scale-110 dark:brightness-0 dark:invert" 
              />
              {!tool.hideLabel && (
                <span className="text-sm md:text-base font-semibold text-[#3A3E45] dark:text-gray-300 whitespace-nowrap font-inter">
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
