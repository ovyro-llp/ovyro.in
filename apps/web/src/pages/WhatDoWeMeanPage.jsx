import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
const WhatDoWeMeanPage = () => {
  return <>
      <Helmet>
        <title>What Do We Mean - The Ovyro Method™</title>
        <meta name="description" content="How The Ovyro Method™ uses the Google 7-11-4 Rule and YouTube Binge Engine™ to drive pre-sold B2B, SaaS, and high-ticket sales calls." />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <Header />

        <section className="pt-40 pb-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1 initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            ease: 'easeOut'
          }} className="text-5xl md:text-7xl font-bold tracking-tighter mb-16">
              What do we mean?
            </motion.h1>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: 0.1,
            ease: 'easeOut'
          }} className="editorial-frame mx-auto max-w-3xl">
              <img src="https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/88082f4453940f581f660212bcfde67f.png" alt="Analytics dashboard showing 7.1K created events over the last 365 days" className="w-full h-auto" />
            </motion.div>

            <motion.p initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            ease: 'easeOut'
          }} className="mt-12 text-3xl md:text-4xl font-bold tracking-tight">
              20 Sales calls a day <span className="text-muted-foreground italic font-medium">last year</span>
            </motion.p>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            ease: 'easeOut'
          }} className="editorial-frame mx-auto max-w-3xl mt-24">
              <img src="https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/2b70c138c26f443ac72e9959ff88ac10.png" alt="Timeline diagrams comparing the old way of prospecting versus modern approaches, each totaling roughly one hour of exposure" className="w-full h-auto" />
            </motion.div>

            <motion.p initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            ease: 'easeOut'
          }} className="mt-12 text-3xl md:text-4xl font-bold tracking-tight">
              We manufacture trust <span className="text-muted-foreground italic font-medium">via The Ovyro Method™ before they ever book a call</span>
            </motion.p>

            <motion.p initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            ease: 'easeOut'
          }} className="mt-24 text-3xl md:text-4xl font-bold tracking-tight">
              How? <span className="text-muted-foreground italic font-medium">Productising your service</span>
            </motion.p>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: 0.1,
            ease: 'easeOut'
          }} className="editorial-frame mx-auto max-w-3xl mt-12">
              <img src="https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/d56b979a388ddff8d9afec283bceea41.png" alt="Productization diagram showing a single Experience triangle scaling into a grid of repeatable Product units" className="w-full h-auto" />
            </motion.div>

            <motion.p initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            ease: 'easeOut'
          }} className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Small experiences given to your B2B, SaaS, and high-ticket prospects that satisfy the Google 7-11-4 Rule. These deep breakdowns prove your execution before the 20-minute order call, eliminating cold pitching and driving 40–60%+ close rates.
            </motion.p>

            <motion.p initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            ease: 'easeOut'
          }} className="mt-24 text-3xl md:text-4xl font-bold tracking-tight">Why trust us?&nbsp;<br /><span className="text-muted-foreground italic font-medium">We have spent a lot!! Trying everything and figuring out exactly what works</span></motion.p>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: 0.1,
            ease: 'easeOut'
          }} className="editorial-frame mx-auto max-w-3xl mt-12">
              <img src="https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/103be722fd386b3c0d740bf95b0f4fe6.png" alt="Google Ads campaigns overview showing 94.4M impressions, $2.8M cost, 711K clicks, and multiple total spend figures" className="w-full h-auto" />
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>;
};
export default WhatDoWeMeanPage;