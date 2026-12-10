import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [rotatingText, setRotatingText] = useState(0);
  const audiences = ['High-Ticket B2B.', 'B2B SaaS.', 'E-commerce Brands.', 'Advisory Firms.', 'Agencies.'];

  useEffect(() => {
    const interval = setInterval(() => {
      setRotatingText((prev) => (prev + 1) % audiences.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const services = [
    {
      title: 'YouTube Binge Engine™',
      description: 'Turn cold prospects into 7-hour believers using screen-share system breakdowns and zero-cost algorithmic retargeting.',
      link: '/services'
    },
    {
      title: 'Revenue-Gated Funnels',
      description: 'Minimalist landing pages, tracked VSLs, and multi-step revenue qualifiers that filter out low-intent leads before they book.',
      link: '/services'
    },
    {
      title: '20-Min Order Calls & Client Conveyor™',
      description: 'Transfer-of-Trust pre-call videos, omnichannel reminders, and automated Slack onboarding so prospects arrive ready to buy.',
      link: '/services'
    }
  ];

  const results = [
    { metric: '40–60%', label: 'Close rate on order calls' },
    { metric: '7,100+', label: 'Pre-sold sales calls created' },
    { metric: '$2.8M+', label: 'Verified ad spend tested' },
    { metric: '<15%', label: 'No-show rate (>85% show-up)' }
  ];

  const process = [
    {
      step: '01',
      title: 'Offer Architecture',
      description: 'We structure your high-ticket offer ($2.5K–$25K+ / ₹50K–₹10L+), pricing ladder, and core thesis for B2B, SaaS, or e-commerce buyers.'
    },
    {
      step: '02',
      title: 'Funnel & Hard-Gate',
      description: 'We deploy your minimalist landing page, tracked VSL, multi-step revenue qualifier, and server-side CAPI & GA4 tracking.'
    },
    {
      step: '03',
      title: 'YouTube Binge Engine™',
      description: 'We map 10 high-intent topic roadmaps, screen-share scripts, and Transfer-of-Trust videos, requiring under 2 hours/week of filming.'
    },
    {
      step: '04',
      title: 'Client Conveyor™',
      description: 'We install your Slack onboarding, automated kickoff SOPs, KPI dashboards, and 20-minute order-confirmation call workflow.'
    }
  ];

  const localBusinesses = [
    'High-Ticket B2B', 
    'B2B SaaS & Tech', 
    'Hybrid E-commerce', 
    'Advisory & Consulting', 
    'Performance Agencies', 
    'Enterprise Services', 
    'High-Ticket Education', 
    'Clinical & Specialty'
  ];

  return (
    <>
      <Helmet>
        <title>Ovyro - Pre-Sold Client Acquisition for High-Ticket B2B, SaaS & E-commerce</title>
        <meta name="description" content="We install The Ovyro Method™: a full-stack acquisition system built on the Google 7-11-4 Rule and an owned YouTube trust engine for high-ticket B2B, SaaS, and e-commerce." />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <Header />

        {/* Hero Section */}
        <section className="relative pt-40 pb-24 md:pt-56 md:pb-32 overflow-hidden">
          <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-6xl"
            >
              <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-bold tracking-tighter leading-[0.9] mb-12">
                Pre-Sold Client<br />
                Acquisition for<br />
                <span className="inline-block relative min-w-[350px]">
                  <motion.span
                    key={rotatingText}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="absolute left-0 text-muted-foreground italic font-medium"
                  >
                    {audiences[rotatingText]}
                  </motion.span>
                  <span className="invisible">{audiences[0]}</span>
                </span>
              </h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20 border-t border-border pt-12">
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                  We install The Ovyro Method™, replacing cold pitches with the Google 7-11-4 Rule and an owned YouTube trust engine so prospects arrive on 20-minute calls pre-sold and ready to buy.
                </p>
                <div className="flex flex-col items-start md:items-end justify-center">
                  <Button
                    asChild
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 active:scale-[0.98] text-lg rounded-none px-10 py-8 shadow-editorial"
                  >
                    <a href="https://sales.ovyro.in" target="_blank" rel="noopener noreferrer">Book a Marketing Consultation</a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Local Businesses Marquee Section */}
        <section className="py-10 border-t border-border bg-background overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-8 fade-left-edge">
              {/* First Track */}
              <div className="flex shrink-0 animate-scroll gap-8 items-center justify-between min-w-full">
                {localBusinesses.map((logo, idx) => (
                  <span key={`logo-1-${idx}`} className="text-lg md:text-xl font-bold tracking-widest uppercase text-muted-foreground/60 whitespace-nowrap">
                    {logo}
                  </span>
                ))}
              </div>
              {/* Duplicated Track for Seamless Loop */}
              <div className="flex shrink-0 animate-scroll gap-8 items-center justify-between min-w-full" aria-hidden="true">
                {localBusinesses.map((logo, idx) => (
                  <span key={`logo-2-${idx}`} className="text-lg md:text-xl font-bold tracking-widest uppercase text-muted-foreground/60 whitespace-nowrap">
                    {logo}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Results Bar */}
        <section className="py-24 bg-muted/30 border-y border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
              {results.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col"
                >
                  <div className="text-5xl md:text-6xl font-bold tracking-tighter mb-4" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {item.metric}
                  </div>
                  <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Services */}
        <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4"
            >
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 sticky top-32">
                The Ovyro Method™
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Done-for-you client acquisition infrastructure built for high-ticket B2B offers, SaaS, and e-commerce brands, installed in 14–30 days.
              </p>
            </motion.div>

            <div className="lg:col-span-8 flex flex-col gap-12">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group flex flex-col md:flex-row gap-8 items-start border-t border-border pt-12"
                >
                  <div className="text-2xl text-muted-foreground/50 font-medium">0{index + 1}</div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold tracking-tight mb-4 group-hover:text-muted-foreground transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-6 max-w-xl">
                      {service.description}
                    </p>
                    <Link
                      to={service.link}
                      className="inline-flex items-center gap-2 font-medium uppercase tracking-widest text-sm hover:gap-4 transition-all duration-300"
                    >
                      Learn more <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial Highlight */}
        <section className="py-40 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-primary mb-12">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto opacity-30"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"></path><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"></path></svg>
            </div>
            <blockquote className="text-3xl md:text-5xl font-medium tracking-tight leading-tight mb-12">
              "The Ovyro Method™ completely replaced our cold outreach and 60-minute pitch calls. Prospects now watch our breakdowns, arrive pre-sold, and close at over 50%."
            </blockquote>
            <div>
              <div className="font-bold uppercase tracking-widest mb-1">Marcus Johnson</div>
              <div className="text-muted-foreground text-sm">VP of Marketing, Canopy</div>
            </div>
          </motion.div>
        </section>

        {/* Process Section */}
        <section className="py-32 bg-foreground text-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-20"
            >
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">Installed in 14–30 Days</h2>
              <p className="text-xl text-background/70 max-w-2xl">
                Zero courses or theoretical coaching. We embed with your team and build the complete 5-layer acquisition architecture.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
              {process.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="border-t border-background/20 pt-8"
                >
                  <div className="text-sm font-bold tracking-widest text-background/50 mb-6">{item.step}</div>
                  <h3 className="text-2xl font-bold tracking-tight mb-4">{item.title}</h3>
                  <p className="text-background/70 leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking CTA Section (Replaces inline form) */}
        <section className="py-40 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">Let's scale your pipeline.</h2>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-12">
              Built for high-ticket B2B offers (≥ ₹50K / $2.5K), SaaS, and e-commerce brands. Book a 20-minute strategy call to install The Ovyro Method™.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 active:scale-[0.98] rounded-none px-12 py-8 text-lg shadow-editorial inline-flex"
            >
              <a href="https://sales.ovyro.in" target="_blank" rel="noopener noreferrer">Book a Marketing Consultation</a>
            </Button>
          </motion.div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;