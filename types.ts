import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
  price: string;
}

export interface Testimonial {
  text: string;
  name: string;
  country: string;
}