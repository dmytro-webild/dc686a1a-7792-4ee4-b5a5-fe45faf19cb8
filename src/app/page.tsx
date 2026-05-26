"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Award, CheckCircle, CreditCard, DollarSign, Heart, Home, MessageCircle, MessageSquare, Rocket, Shield, ShieldCheck, Star, Wallet, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="noise"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Process",
          id: "#process",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Cornerstone Contractors"
      button={{
        text: "Call Now",
        href: "tel:+1-555-555-5555",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardScroll
      background={{
        variant: "plain",
      }}
      title="Honest Service. Done Right The First Time."
      description="Trusted by Texas homeowners for fast HVAC repairs, fair pricing, and dependable service. We are Licensed & Insured with Fast Response Times, a Local Texas Company, and 5-Star Rated."
      tag="5-Star Rated"
      tagIcon={Star}
      tagAnimation="slide-up"
      buttons={[
        {
          text: "Request Service",
          href: "#contact",
        },
        {
          text: "Call Now",
          href: "tel:+1-555-555-5555",
        },
      ]}
      buttonAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/strict-young-male-builder-wearing-uniform-safety-helmet-raising-gas-wrench-white_141793-74714.jpg?_wi=1"
      imageAlt="Professional HVAC technician working on an outdoor unit"
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="They got me back up and running within two days. Cornerstone Contractors provided honest communication and fair pricing throughout the process."
      rating={5}
      author="Sarah J., Texas Homeowner"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",
          alt: "Customer Sarah J.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-businessman-sitting-by-table-cafe-with-laptop-computer-looking-away-while-holding-book-cup-coffee_171337-5594.jpg",
          alt: "Customer Michael C.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-with-mug-kitchen_23-2148334735.jpg",
          alt: "Customer Emily R.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-african-american-girl-sitting-cafe_1262-3083.jpg",
          alt: "Customer David K.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-businesswoman-smiling-looking-camera-successful-confident-grey-haired-manager-sitting-office-room-workplace-business-management-concept_74855-7343.jpg",
          alt: "Customer Jessica L.",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "hvac-repair",
          name: "HVAC Repair",
          price: "Expert Diagnostics",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=37svvx",
          imageAlt: "HVAC Repair icon",
        },
        {
          id: "ac-install",
          name: "AC Installation",
          price: "Seamless Setup",
          imageSrc: "http://img.b2bpic.net/free-vector/heating-icons-set_1284-10669.jpg",
          imageAlt: "AC Installation icon",
        },
        {
          id: "heating-services",
          name: "Heating Services",
          price: "Warmth Guaranteed",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=dm59d2",
          imageAlt: "Heating Services icon",
        },
        {
          id: "emergency-repairs",
          name: "Emergency Repairs",
          price: "24/7 Fast Response",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-enjoys-it-s-time-go-home_329181-11014.jpg",
          imageAlt: "Emergency Repairs icon",
        },
        {
          id: "maintenance",
          name: "Maintenance",
          price: "Seasonal Tune-ups",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-notebook-with-sos-water-drop_23-2148485613.jpg",
          imageAlt: "Maintenance icon",
        },
        {
          id: "warranty-assist",
          name: "Warranty Assistance",
          price: "Dedicated Support",
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-our-services-label-collection_23-2149947247.jpg",
          imageAlt: "Warranty Assistance icon",
        },
      ]}
      title="Our Expert HVAC Services"
      description="Providing comprehensive heating and cooling solutions to Texas homeowners with unparalleled reliability and expertise."
    />
  </div>

  <div id="why-choose-us" data-section="why-choose-us">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Honest Pricing",
          description: "Clear, upfront costs with no hidden fees. We provide fair and competitive rates.",
          icon: Wallet,
          mediaItems: [
            {},
            {},
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/three-people-discussing-plan-factory_1303-30624.jpg",
          imageAlt: "professional HVAC team smiling",
        },
        {
          title: "Fast Turnaround",
          description: "Quick diagnosis and efficient repairs to get your systems running smoothly again.",
          icon: Rocket,
          mediaItems: [
            {},
            {},
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/strict-young-male-builder-wearing-uniform-safety-helmet-raising-gas-wrench-white_141793-74714.jpg?_wi=2",
          imageAlt: "professional HVAC team smiling",
        },
        {
          title: "Friendly Communication",
          description: "We keep you informed every step of the way with professional and courteous service.",
          icon: MessageCircle,
          mediaItems: [
            {},
            {},
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",
          imageAlt: "professional HVAC team smiling",
        },
        {
          title: "Experienced Technicians",
          description: "Our certified team brings years of expertise to every job, ensuring quality work.",
          icon: Award,
          mediaItems: [
            {},
            {},
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/happy-businessman-sitting-by-table-cafe-with-laptop-computer-looking-away-while-holding-book-cup-coffee_171337-5594.jpg",
          imageAlt: "professional HVAC team smiling",
        },
        {
          title: "Warranty Support",
          description: "Comprehensive warranty assistance for peace of mind and lasting solutions.",
          icon: ShieldCheck,
          mediaItems: [
            {},
            {},
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-with-mug-kitchen_23-2148334735.jpg",
          imageAlt: "professional HVAC team smiling",
        },
        {
          title: "Local Trusted Company",
          description: "Proudly serving our Texas community with local values and dedicated service.",
          icon: Home,
          mediaItems: [
            {},
            {},
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-african-american-girl-sitting-cafe_1262-3083.jpg",
          imageAlt: "professional HVAC team smiling",
        },
      ]}
      title="Service You Can Actually Trust."
      description="At Cornerstone Contractors, we believe in transparent, reliable service that puts you first. Discover what makes us the preferred choice for Texas homeowners."
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Built Around People, Not Just Projects."
      metrics={[
        {
          icon: Heart,
          label: "Honesty",
          value: "Core Value",
        },
        {
          icon: MessageSquare,
          label: "Communication",
          value: "Always Transparent",
        },
        {
          icon: DollarSign,
          label: "Fair Pricing",
          value: "No Surprises",
        },
        {
          icon: CheckCircle,
          label: "Dependable Work",
          value: "Quality Guaranteed",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="process" data-section="process">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "step1",
          title: "1. Schedule Your Service",
          content: "Easily book an appointment online or call us directly. Our friendly team will help you find a convenient time.",
        },
        {
          id: "step2",
          title: "2. Professional Inspection",
          content: "Our experienced technicians conduct a thorough inspection, diagnose issues, and provide clear solutions.",
        },
        {
          id: "step3",
          title: "3. Fast & Reliable Repair",
          content: "We perform efficient, high-quality repairs with lasting results, getting your system back up quickly.",
        },
      ]}
      title="Our Simple 3-Step Process"
      description="Working with Cornerstone Contractors is designed to be easy and stress-free. We guide you through every step to ensure a smooth experience."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="financing" data-section="financing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "flexible-financing",
          badge: "Options",
          badgeIcon: CreditCard,
          price: "Flexible",
          subtitle: "Payment Plans",
          features: [
            "Tailored to your budget",
            "Easy application process",
            "Quick approval",
          ],
        },
        {
          id: "warranty-assistance",
          badge: "Protection",
          badgeIcon: Shield,
          price: "Full",
          subtitle: "Warranty Support",
          features: [
            "Coverage for parts & labor",
            "Peace of mind guaranteed",
            "Dedicated support team",
          ],
        },
      ]}
      title="We Help You Find The Best Solution — Not The Most Expensive One."
      description="Understanding that HVAC needs can be unexpected, we offer flexible financing options and comprehensive warranty assistance to ensure you get the best service without financial strain."
    />
  </div>

  <div id="final-cta" data-section="final-cta">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      title="Need Reliable Service Today?"
      description="Call Cornerstone Contractors for honest work and fast response times. We're here to solve your HVAC problems."
      buttons={[
        {
          text: "Call Now",
          href: "tel:+1-555-555-5555",
        },
        {
          text: "Request Appointment",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="emergency" data-section="emergency">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="24/7 Availability"
      tagIcon={Zap}
      tagAnimation="slide-up"
      title="HVAC Problems Don’t Wait. Neither Do We."
      description="When you have an urgent HVAC issue, our team is ready to provide fast and reliable emergency service."
      buttons={[
        {
          text: "Call Now",
          href: "tel:+1-555-555-5555",
        },
        {
          text: "Schedule Emergency Repair",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "HVAC Repair",
              href: "#services",
            },
            {
              label: "AC Installation",
              href: "#services",
            },
            {
              label: "Heating Services",
              href: "#services",
            },
            {
              label: "Emergency Repairs",
              href: "#emergency",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Process",
              href: "#process",
            },
            {
              label: "Financing & Warranty",
              href: "#financing",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Call: (555) 555-5555",
              href: "tel:+1-555-555-5555",
            },
            {
              label: "Email: info@cornerstone.com",
              href: "mailto:info@cornerstone.com",
            },
            {
              label: "Service Areas: All of Texas",
              href: "#",
            },
            {
              label: "Business Hours: Mon-Fri, 8 AM - 5 PM",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Cornerstone Contractors. All rights reserved."
      bottomRightText="Built on Trust."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
