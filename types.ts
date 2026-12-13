import React from 'react';

export type Language = 'ar' | 'en';

export interface Experience {
  id: string;
  name: string;
  role: string;
  tags: string[];
  logoUrl: string;
  link?: string;
}

export interface ExperienceSectionData {
  title: string;
  subtitle: string;
  items: Experience[];
}

export interface Project {
  id: string;
  title: string;
  role?: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link?: string;
  highlight?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
  /** Android package, when the site has an app that should open instead of the web page. */
  androidPackage?: string;
}