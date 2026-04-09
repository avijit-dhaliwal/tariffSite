import React from 'react';
import dynamic from 'next/dynamic';

const Header = dynamic(() => import('@/components/Header'), { ssr: true });
const Hero = dynamic(() => import('@/components/Hero'), { ssr: true });
const About = dynamic(() => import('@/components/About'), { ssr: true });
const Services = dynamic(() => import('@/components/Services'), { ssr: true });
const Plans = dynamic(() => import('@/components/Plans'), { ssr: true });

const ContactForm = dynamic(() => import('@/components/ContactForm'), { ssr: true });
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true });

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Services />
      <Plans />
    
      <ContactForm />
      <Footer />
    </main>
  );
} 