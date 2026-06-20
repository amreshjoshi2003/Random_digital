'use client';

import React from 'react';
import Head from 'next/head';

import Hero from '@/components/services/Agenting AI/hero';
import Services from '@/components/services/Agenting AI/Services';
import UseCases from '@/components/services/Agenting AI/UseCases';
import Process from '@/components/services/Agenting AI/Process';
import CTA from '@/components/services/Agenting AI/CTA';

const AgentingAIPage = () => {
  const title = 'Transform Your Business with Intelligent AI Agents | Radoms Digital';
  const description =
    'Deploy custom AI agents that automate complex workflows, enhance customer experiences, and drive measurable business results.';
  const url = 'https://www.radomsdigital.com/ai-agent';
  const image = 'https://www.radomsdigital.com/images/aiblog.jpg';
  const siteName = 'Radoms Digital';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Enterprise AI Agent Development',
    description: description,
    provider: {
      '@type': 'Organization',
      name: siteName,
      url: 'https://www.radomsdigital.com',
      logo: 'https://www.radomsdigital.com/images/logo.png'
    },
    offers: {
      '@type': 'Offer',
      url
    }
  };

  return (
    <>
      <Head>
        <title>{title}</title>

        {/* Required / Helpful meta tags */}
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Canonical */}
        <link rel="canonical" href={url} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteName} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta property="og:image:alt" content="AI agents powering business automation" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@RadomsDigital" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <main className="bg-white text-gray-900">
        {/* Landmark for accessibility */}
        <section aria-label="Hero" className="w-full">
          <Hero />
        </section>

        <section aria-label="Services we offer" className="w-full">
          <Services />
        </section>

        <section aria-label="Use cases" className="w-full">
          <UseCases />
        </section>

        <section aria-label="Our process" className="w-full">
          <Process />
        </section>

      
        <section aria-label="Call to action" className="w-full">
          <CTA />
        </section>
      </main>
    </>
  );
};

export default AgentingAIPage;
