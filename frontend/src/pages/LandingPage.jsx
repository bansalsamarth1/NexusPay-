import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { Features } from '../components/Features';
import { CardTypes } from '../components/CardTypes';
import { DashboardLedger } from '../components/DashboardLedger';
import { FAQ } from '../components/FAQ';
import { Footer } from '../components/Footer';

export function LandingPage() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <CardTypes />
      <DashboardLedger />
      <FAQ />
    </>
  );
}
