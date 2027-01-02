import React from 'react';
import { Metadata } from 'next';
import GenericHero from '../components/ui/GenericHero';
import GenericServicesGrid from '../components/ui/GenericServicesGrid';
import CallToActionNew from '../components/ui/CallToActionNew';
import StatsBand from '../components/ui/StatsBand';

export const metadata: Metadata = {
  title: 'Car Wash Services Minnesota | Equipment, Chemicals, Installation & Consulting',
  description: 'Full-service carwash company in Minnesota - equipment sales, chemical supply, installation and construction, service and maintenance, and consulting. Serving MN, ND, SD, and WI for all vehicle wash needs including tunnel systems, semi truck washes, and fleet wash solutions.',
  keywords: 'car wash services Minnesota, carwash company MN, vehicle wash services, car wash equipment sales MN, carwash chemicals Minnesota, car wash installation MN, carwash builder, car wash maintenance Minnesota, fleet wash services, semi truck wash services, car wash consulting MN, full service carwash company, Belanger PECO PDQ Sonny\'s dealer Minnesota, Vertech Labs ChemQuest Simoniz chemicals MN, Cat Pumps General Pump service Minnesota, carwash equipment Midwest, carwash chemicals Midwest',
  alternates: { canonical: '/services' },
  openGraph: {
    images: ['/share-card.jpg'],
    title: 'Car Wash Services Minnesota | Equipment, Chemicals, Installation & Consulting',
    description: 'Full-service carwash company in MN - equipment, chemicals, installation, maintenance, and consulting for all vehicle wash types.',
    type: 'website',
    url: 'https://www.carwashtechnologiesmn.com/services',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Car Wash Services Minnesota | Equipment, Chemicals, Installation & Consulting',
    description: 'Full-service carwash company in MN - equipment, chemicals, installation, maintenance, and consulting for all vehicle wash types.',
  },
};

export default function Services() {
  const coreServices = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 7.172V5L8 4z" />
        </svg>
      ),
      title: 'Equipment Sales',
      description: 'Premium wash equipment from leading manufacturers. We help you choose the right equipment for your specific needs and budget.',
      link: '/equipment-sales',
      backgroundImage: '/imgs/Carwash1.webp'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'Installation & Setup',
      description: 'Professional installation services ensuring your equipment is properly configured and optimized for maximum performance.',
      link: '/installation-setup',
      backgroundImage: '/imgs/partners/eurovac-central-vacuum-system.webp'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: 'Chemical Sales',
      description: 'High-performance wash chemicals for superior cleaning results. We offer flexible chemical programs and delivery options.',
      link: '/chemical-sales',
      backgroundImage: '/imgs/chems/MixStir.webp'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      title: 'Service & Maintenance',
      description: 'Expert service and maintenance to keep your equipment running smoothly. Emergency service available.',
      link: '/service-maintenance',
      backgroundImage: '/imgs/partners/avw-undercarriage-washer.webp'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: 'Consulting Services',
      description: 'Expert guidance for site development, operational optimization, and business strategy to help you succeed.',
      link: '/consulting',
      backgroundImage: '/imgs/partners/eurovac-vacuum-canopy-aerial.webp'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: 'Training & Support',
      description: 'Comprehensive training programs and ongoing support to ensure your team operates equipment safely and efficiently.',
      link: '/contact',
      backgroundImage: '/imgs/partners/ds-iq-pump-stand.webp'
    }
  ];

  const supportingPages = [
    {
      title: 'Car Wash Builders Minnesota',
      description: 'Focused overview for owners searching for a design-build contractor and turnkey builder partner.',
      href: '/car-wash-builders-minnesota',
    },
    {
      title: 'Car Wash Chemical Suppliers Minnesota',
      description: 'Chemical manufacturers, supply programs, delivery support, and site-level tuning guidance.',
      href: '/car-wash-chemical-suppliers-minnesota',
    },
    {
      title: 'Car Dealership Car Wash Installation',
      description: 'Dealership-specific wash planning, equipment selection, retrofit work, and startup support.',
      href: '/car-dealership-car-wash-installation',
    },
    {
      title: 'Automated Car Wash Equipment Minnesota',
      description: 'Automatic systems, blowers, parts, and replacement equipment for Midwest operators.',
      href: '/automated-car-wash-equipment-minnesota',
    },
    {
      title: 'Automatic Car Wash Repair Minnesota',
      description: 'Emergency service, preventive maintenance, and repair support for active wash sites.',
      href: '/automatic-car-wash-repair-minnesota',
    },
    {
      title: 'Heavy-Duty Vehicle Wash Systems',
      description: 'Truck, fleet, and heavy-duty vehicle wash solutions for terminals, yards, and municipalities.',
      href: '/truck-wash',
    },
  ];

  return (
    <div className="min-h-screen">
      <GenericHero
        eyebrow="Professional Wash Solutions"
        title="Our Services"
        highlightedWord="Services"
        subtitle="Complete Solutions for Your Wash Business"
        description="From initial consultation to ongoing support, we provide comprehensive solutions for your wash business. Equipment sales, installation, chemicals, service, and consulting."
        buttons={[
          {
            text: "Get Started",
            href: "/contact",
            variant: "primary"
          },
          {
            text: "View Projects",
            href: "/projects",
            variant: "secondary"
          }
        ]}
        backgroundVariant="dark"
        showPattern={true}
        leftImage="/imgs/partners/avw-tunnel-wash-lights.webp"
        rightImage="/imgs/BelangerTunnel.webp"
        centerLane="strong"
        compact={true}
      />

      <StatsBand
        badge="Full-Service Partner"
        heading="One team for the entire wash."
        image="/imgs/partners/avw-wash-brush-detail.webp"
        stats={[
          { value: '50+', label: 'Yrs Combined Exp.' },
          { value: '99+', label: 'Projects Delivered' },
          { value: '4', label: 'States Served' },
          { value: 'End-to-End', label: 'Support' },
        ]}
      />

      <GenericServicesGrid
        eyebrow="What We Do"
        title="Our Core Services"
        highlightedWord="Core"
        description="From initial consultation to ongoing support, we provide comprehensive solutions for your wash business"
        items={coreServices}
        columns={3}
        backgroundVariant="light-grey"
      />

      <section className="bg-white py-14 sm:py-16 border-t border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#f0da11]" />
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Service Guides</span>
              <div className="w-8 h-px bg-[#f0da11]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              Focused pages for common Minnesota and Midwest needs
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              If you are searching for a specific service type, these pages go deeper than the broad overview.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {supportingPages.map((page) => (
              <a
                key={page.href}
                href={page.href}
                className="border border-gray-200 bg-slate-50 p-5 transition-colors hover:border-[#f0da11] hover:bg-white"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{page.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{page.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CallToActionNew
        title="Let's Build Something Great"
        description="Join hundreds of satisfied customers across the Midwest who trust Carwash Technologies for their equipment, service, and chemical needs."
        buttons={[
          {
            text: "Get Started Today",
              href: "/contact",
            variant: "primary"
          },
          {
            text: "View Flagship Project",
            href: "/projects/worlds-longest-carwash",
            variant: "secondary"
          }
        ]}
        contactInfo={{
          phone: "(612) 408-9010",
          address: "322 19th St. SW<br />Forest Lake, MN 55025",
          showContactCard: true
        }}
      />
    </div>
  );
}

