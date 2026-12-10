import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';

const TestimonialsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const testimonialsPerPage = 9;

  const testimonials = [
    {
      name: 'Zakk',
      role: 'Fitness Coach',
      content: '100k/mo',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/0bbf5b94b2e02f37f4e20c869eb495ac.png',
    },
    {
      name: 'erik',
      role: 'Marketing Professional',
      content: 'all good my man\n\nwhen your cost per booked call is really good for example for this one ad its $81 cost per booked call but the cost per call taken is $445\n\nBut I closed on PIF on that ad for $7800 up front',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/c984fac014d6101163d52d104e088029.png',
    },
    {
      name: 'Andy',
      role: 'Business Owner',
      content: 'You know that feeling you get when you launch your first campaign "ever", get your first lead, and realize all the systems worked perfectly? That\'s me right now',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/e91c0c355cdd6f241aad844bc92fb72a.png',
    },
    {
      name: 'Thomas',
      role: 'Sales Director',
      content: 'For sure!\n\nAd Spend: $5,087.92\nLeads: 177\nCost per Lead: $28\nCalls Booked: 5\nCost per Call: $28\nCalls Taken: 5\nNew Sign-Ups: 2\nRevenue: $15,600\nCash: $15,600\n\nLooking to triple that this month, I\'ve been trying to get my messaging more dialed in to show that the way I do things is different than my competitors.',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/a47c1c982df057efd35d83a8b133d867.png',
    },
    {
      name: 'Jonny C',
      role: 'Sales Operations',
      content: 'the loan scenarios are absolutely flying in right now\n\nthe increase in ad spend helped, just need to close some of these loans asap so i can keep the ad spend up\n\ni also think advertising on the weekend helped as well, got more scenarios on the weekend, seems like people sit down and do their research on weekends when theyre less busy from the week\n\nwill review the loom video when i get home tonight',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/7dfddd52038c55b3313852197df8240d.png',
    },
    {
      name: 'Jay',
      role: 'Campaign Manager',
      content: 'bookings from 50k script day 1.....',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/ae94e064df945bf051cf4c417218e0fd.png',
    },
    {
      name: 'Robert',
      role: 'Marketing Lead',
      content: 'todays stats so far\n\nAmount Spent: $354.45\nSubmissions: 16\nCPS: $22.15\nMQLs: 8\nCPMQLs: $44.31\nBCs: 9\nCPBC: $39.38\n\nabsolutely crushing marketing team is killing it',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/fb829e7096883013aa7891250d0db282.png',
    },
    {
      name: 'Gustavo',
      role: 'Sales Executive',
      content: 'RING RING RING\n\nJust got a sweet sweet deposit of $1450 for a part-time ISA (3 Month contract). We hadn\'t signed a big deal like that in a couple weeks. LETS GOOOOO!',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/5776108fe79c8798d644a798059dc55a.png',
    },
    {
      name: 'Ferg',
      role: 'Sales Leadership',
      content: 'RING THE BELL\n\nWas pretty cool to catch my sales guy on our Monday morning "catch-up" call, inform me for the first time that he sold $3.7k worth of Monthly contracts this weekend!\n\n$1200/m\n$750/2wk (1.5k/m)\n$250/wk (1k/m)\n\nMoral of the story, go find yourself some killer sales people!\n\n$67k/m now!!! Going for 100k by summer\n\nThis week I make the commitment to cut the BS, and focus 100% on SALES SALES SALES.. Catch me and my partner, and our sales guy ALL relentless on the phones this week.\n\nWill keep you posted',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/5400845e87569f69a81201824b480476.png',
    },
    {
      name: 'DePaul',
      role: 'Agency Owner',
      content: 'Ring The BELL!\n\nThe slight edge is working for me!\n\nI just got payment from a client that put down a security deposit 2 weeks ago!\n\nI don\'t have the screenshot because it\'s kind of broken up and didn\'t go through my stripe. Excited though to finally have some momentum! I have never had more than 1 client at a time EVER in my agency so it feels great to have multiple clients. I\'m looking forward to the future!\n\nKeep scaling guys!',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/5741cc346f0f9724a3395d97abeaedc4.png',
    },
    {
      name: 'Chris',
      role: 'Business Owner',
      content: 'Starting March With a Ding Ding 🔔\n\n"Marketing System Agreement" document has been completed and is now paid.',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/18b68a05dcc1750165ef75727c15ddea.png',
    },
    {
      name: 'Monty',
      role: 'Sales Director',
      content: 'Also, we broke $100k cash on hand this month',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/b76b4d01c63e286453d35d1d8e74849e.png',
    },
    {
      name: 'Sebastian',
      role: 'Sales Professional',
      content: 'Calls are flooding in man I\'m pumped. Woke up to 3 bookings, felt good lol. Had my first call yesterday and he was a solid prospect, understood the value proposition, and we had a productive convo. Wanted to review the proposal but we\'ll find out today or tomorrow if he closes. Although I think getting these calls for cheap is such a W because we can really play the field with prospects and increase our opportunities',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/49e3ddde37e7e21f6550e94fdca97dfa.png',
    },
    {
      name: 'Ruth',
      role: 'Marketing Manager',
      content: '@Franbeau Rhaz Beduya\n\nTotal ad spend: $2970\nLeads: 1202\n\n• total applications (199 Applications, 66 YES): 16.5%\n• total calls booked (25): 38%\n• showed up (12): 48%\n• closed (7 who have paid, 2 who have not paid, 1 still thinking, 1 said yes then ghosted): 58% of actual paids!!!\n\n$424 per closed lead.',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/ef56f14d69551b9aa4acb41e2189eb7b.png',
    },
    {
      name: 'Justin',
      role: 'Sales Executive',
      content: 'One more closed deal last night! That makes the totals for the last two days:\n\nTotal # of Booking: 30\nTotal # of Sales Calls Conducted: 9 (not included: one no-show and three cancelled poor leads)\nTotal # of New Sales / Total Sales from Launch: 2 (22% close rate)\nTotal Contract Value Sold: $10,000\nTotal Cash collected: $6,667\n\n5 more calls lined up today and 6 tomorrow.',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/e3d0c1929e55f1cdbe82554889fb4151.png',
    },
    {
      name: 'Monty',
      role: 'Sales Director',
      content: 'Our deal value is $5k for 90-days. We\'re going to increase to $7.5 starting Jan 15th with the launch of our new website',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/da938377dae967ec9a3849881a1168ec.png',
    },
    {
      name: 'Joe',
      role: 'Sales Leadership',
      content: 'Ring the MOTHER F*CKING BELL @here\n\n11 Enrollments and 69% Call Close % to start March...let\'s keep GROWING!\n\nShout out to @Bogdan Padua for leading our sales team and always having them ready!\n\nNew Levels loading!\n\n2 files',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/6dcb44bea7aabd0a977c10f4d3a95d99.png',
    },
    {
      name: 'Andrew',
      role: 'Agency Owner',
      content: 'RING THE FUCKING BELL BOYS!!!!!!!\n\nJust got notification of signed proposal and a text saying she can\'t wait to work with me. Bout to send over On-Boarding Docs right now.\n\nBOOM... So pumped right now.\n\nPlus had a pitch call with another lady today, walked through pitch deck and afterwards she said "I need to fire Zillow and come with you". But she is moving all next week so we have a confirmation on the call to talk a week from Monday.\n\nThis Shit Works......',
    },
    {
      name: 'Mathew',
      role: 'Agency Owner',
      content: "we've made $52,995.88USD front end (with a $500 recurring SaaS subscription, not included in the 52k)\n\nInvested to date $5,659.76USD",
    },
    {
      name: 'Daniela',
      role: 'Agency Owner',
      content: '#RingTheBell 10K order today, $1800 yesterday....still working on my sales page but wanted to keep the good vibes high and celebrate the wins!',
    },
    {
      name: 'Anthony',
      role: 'Agency Owner',
      content: 'Yeah we have spent just around $1,600-$2k in ad spend and have been churning out meetings. Have closed 2 clients in the last week and a half for 7,500 PIF and another 6k PIF. We have another 1-2 open, one paid a down payment, other one is talking to a business partner. Guys support has been great!',
    },
    {
      name: 'Barney',
      role: 'Agency Owner',
      content: "#RingTheMotherFreakingBell\n\n$1,000/month Canadian Cleaning Company Client\n\n$2,000/month Real Estate Lead Gen Client.\n\nBoom.\n\nThis will be my best month so far this year - has been a slower start to my year - but it's looking to cross $40/month finally - just in my agency work.\nNot my other Summit subscription business.",
    },
    {
      name: 'Andrew',
      role: 'Agency Owner',
      content: 'Finally time to ring the bell\n\n$2500/m realtor including adspend. Thanks Gustavo for helping out.\n\n$1000/m plus adspend verbal yes on a medspa',
    },
    {
      name: 'Kyle',
      role: 'Agency Owner',
      content: "Hey guys, hope you all had a great weekend. Just wanted to let you know that I closed a deal with a previous client for $5k/mo + 20% revenue share to help them scale up their coaching program over the next 6-12 months. Really excited about this deal and am planning on going all in with them (handling content creation, advertising, setting and sales). That being said, I'm going to stop the cold emails and just focus entirely on getting them to a 7-figure program. I want to say thanks for everything you guys have helped me with. I've learned a ton in this program and don't know if I would've gotten this deal if I hadn't joined. So thank you all for everything!",
    },
    {
      name: 'Sarah',
      role: 'Agency Owner',
      content: "#RingTheBell\nJust sold our second client and we have another call today that seems like a sure shot. That's about one sale/week in the past 3 weeks, and we haven't even started ads yet - just sharing copy from our $50K script and assets on IG.\nAn interesting discovery: we anticipated our target audience would be male (we sell a virtual strength training program), but our past two sales have been women; so will definitely consider in our outreach strategy going forward.",
    },
    {
      name: 'Natalya',
      role: 'Agency Owner',
      content: "we closed at $7,500 upfront for month 1 (initial buildout), then $3,500 per month after that to manage it all + 20% of revenue after ad spend",
    },
    {
      name: 'Sean',
      role: 'Agency Owner',
      content: 'after making the changes recommended in the coaching call on tuesday i got three new leads and 1 booking last night also i just closed the booked call and have another call in a half hour so far made 2600 from the adds just need to work on closing on the higher ticket offer',
    },
    {
      name: 'David',
      role: 'Sales Team',
      content: 'Morning brother, here we go.\n\n# of New Booking: 3\n# of Sales Calls Conducted: 3\n# of New Sales / Total Sales from Launch: 3\nContract Value Sold: 4740\nCash collected: 5840',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/3ed315ab576974ac75f15f0aedf56b12.png',
    },
    {
      name: 'Will',
      role: 'Sales Executive',
      content: '$20,750 so far, booked a call for Monday, will be back home on the island ready to rock and roll. Thanks man for your help and patience so far, locked in for this year!',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/db39fcae7eddfc3afba7b3d22a917188.jpg',
    },
    {
      name: 'Amélie',
      role: 'Agency Owner',
      content: '9 000$ sold today - 750$ deposit\n\n2 ideal clients in my perfect niche, with their business running in the wellness-beauty industry.\n\nI haven\'t got my VA yet: Instagram stories pitch and warming up leads is so important !!!\n\nSo happy.',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/5f09cdc0e0098bc3625a8aeb9f93c518.png',
    },
    {
      name: 'Christin',
      role: 'Sales Professional',
      content: 'I really loved y\'all\'s sales training yesterday! I went on this call super confident about the fact that I can help her and simply showed up in that form! It felt truly awesome!!!',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/c0450108734f44da932064d79fe2a9e8.png',
    },
    {
      name: 'Zach',
      role: 'Business Owner',
      content: 'Adding a little more friction to ads has allowed me to get such higher quality leads and people that are so much closer to making a decision.\n\nAnd I\'m paying like $15/booked call.\n\nI\'ve already sold like $1500 worth of Downsells this month too - so liquidating ad costs + even being profitable off of just Downsells.',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/1b74c9659a0220d98be976010136eb10.png',
    },
    {
      name: 'William',
      role: 'Agency Owner',
      content: 'Whats Up Fam!! Ring The Bell!! 🔔\n\nJust closed another Realtor 1600 a month plus ad spend 🔥🔥🔥\n\n3 month min and we have a co sponsor with a lender he is paying about half!\n\nLets Go!!',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/4f84e97a70fe2d628566802e0179b77e.png',
    },
    {
      name: 'Zach',
      role: 'Business Owner',
      content: 'Hey man, sorry I\'ve been out of pocket. Been running ads and booking calls for like $10-15. Closed one into the program on Friday - $1500 cash collected and I\'ve closed 2 others into the downsell. One of them paid $497 upfront and the other is on a 6 month payment plan, so basically all ad spend got liquidated already.\n\nAds are working so I\'m just gonna keep doing that!',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/f72ae3257dcd0126917b2f9cb1cc828c.png',
    },
    {
      name: 'Miguel',
      role: 'Agency Owner',
      content: 'Hey man! Well, I broke a personal record and generated 82k USD this month in sales!!! All organic marketing too, so that\'s 111,000 CAD. I\'ve broken the 6-figure/month milestone which is pretty cool. The crazy part is I know it could be 5 times more because we haven\'t even implemented anything new yet so this could be 5x the amount within the next several months 🔥🔥🔥',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/51bdba4daa8aa5c06a65061419abba33.png',
    },
    {
      name: 'Mason',
      role: 'Sales Director',
      content: 'Hey guys, just want to #ringthebell and share the news as we got our first close yesterday from our new funnel / offer! $9000 USD contract broken across 3 months, and it seems like shes going to be a solid client. Thanks again for the support, and heres to many more. Lets roll 🚀💪',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/c76cdccb29b9f471a64ecf1855c7fd44.png',
    },
    {
      name: 'Ane',
      role: 'Agency Owner',
      content: 'Ringing the bell as I\'m literally just starting out with the program (small yet important win!) 🔔\n\nI sent three interview messages today...\n\nGot two responses back personally from the leaders of the largest NFT projects...\n\n...one interview scheduled + one to get back to me today...\n\nFingers crossed, these people are at the very top!\n\nLet\'s goooo Monday 🔥🔥🔥',
      image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/8736873443238433e8e085a5c864a47c.png',
    }
  ];

  const featuredTestimonial = {
    name: 'Bridger',
    role: 'Sales Team',
    content: 'we\'re having KILLER day as well. had a sales rep in a slump with zero deals for week... did intense training with him today, got him in right head space and motivated... 3 deals and $12k cash from him and $5200 from my other rep!',
    image: 'https://horizons-cdn.hostinger.com/b85ea46e-db5b-4907-8a7f-d8fa1e45571a/3e454fb11a58543c8a89a2cb15f06408.png',
  };

  // Pagination logic
  const totalPages = Math.ceil(testimonials.length / testimonialsPerPage);
  const startIndex = (currentPage - 1) * testimonialsPerPage;
  const endIndex = startIndex + testimonialsPerPage;
  const paginatedTestimonials = testimonials.slice(startIndex, endIndex);

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <Helmet>
        <title>Client Success - Ovyro</title>
        <meta name="description" content="Read what our clients say about working with us. Real feedback and marketing metrics from companies we've helped grow." />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Header />

        {/* Hero */}
        <section className="pt-40 pb-24 md:pt-56 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-5xl"
          >
            <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-bold tracking-tighter leading-[0.9] mb-12">
              Results from<br />
              <span className="text-muted-foreground italic font-medium">our partners.</span>
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mt-20 border-t border-border pt-12">
              <div className="md:col-span-8 md:col-start-5">
                <p className="text-xl md:text-3xl text-muted-foreground leading-relaxed font-light">
                  We measure our success strictly by the revenue and growth our clients achieve. Here's what they have to say about partnering with our agency.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Featured Testimonial (Oversized Editorial) */}
        <section className="py-32 bg-foreground text-background">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Quote className="w-12 h-12 mx-auto mb-12 text-background/30" />
              <blockquote className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1] mb-16">
                "{featuredTestimonial.content}"
              </blockquote>

              <div className="border-t border-background/20 pt-8 max-w-xs mx-auto">
                <div className="font-bold uppercase tracking-widest text-sm mb-2">{featuredTestimonial.name}</div>
                <div className="text-background/60">{featuredTestimonial.role}</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Testimonials Grid (Clean, minimal borders) */}
        <section className="py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
              {paginatedTestimonials.map((testimonial, index) => (
                <motion.div
                  key={`${testimonial.name}-${currentPage}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                  className="flex flex-col h-full"
                >
                  {testimonial.image && (
                    <div className="mb-8 rounded-lg overflow-hidden editorial-frame">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                  
                  <p className="text-lg leading-relaxed mb-8 flex-grow text-foreground/80">
                    "{testimonial.content}"
                  </p>

                  <div className="mt-auto border-t border-border pt-6">
                    <div className="font-bold text-sm tracking-widest uppercase mb-1">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-center gap-6 mt-20 pt-12 border-t border-border">
              <button
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
                className="flex items-center gap-2 px-6 py-3 rounded-none border border-border text-foreground disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted/50 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                <span className="text-sm font-medium">Previous</span>
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-10 h-10 rounded-none font-medium transition-colors ${
                      currentPage === page
                        ? 'bg-primary text-primary-foreground'
                        : 'border border-border text-foreground hover:bg-muted/50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 px-6 py-3 rounded-none border border-border text-foreground disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted/50 transition-colors"
              >
                <span className="text-sm font-medium">Next</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-40 bg-muted/30 border-t border-border text-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">Ready to grow?</h2>
              <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
                Join the ambitious brands that trust us to scale their marketing efforts and drive real revenue.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 active:scale-[0.98] rounded-none px-12 py-8 text-lg shadow-editorial"
              >
                <a href="https://sales.ovyro.in" target="_blank" rel="noopener noreferrer">Book a Strategy Call</a>
              </Button>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default TestimonialsPage;
