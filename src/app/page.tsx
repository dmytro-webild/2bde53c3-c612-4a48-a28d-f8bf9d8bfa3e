"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="largeSizeMediumTitles"
        background="grid"
        cardStyle="glass-depth"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Classes",
          id: "features",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Fifa Dance Club"
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Feel the Beat at Fifa Dance Club"
      description="Unleash your passion, refine your rhythm, and join the most vibrant dance community. High-intensity classes for every skill level."
      tag="Join the Movement"
      buttons={[
        {
          text: "Start Dancing",
          href: "#contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_39wUS55JyAFrwEMgYtJH8uLR3B2/a-high-energy-dynamic-shot-of-dancers-in-1774607706812-4945d988.png?_wi=1"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Welcome to ",
        },
        {
          type: "image",
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_39wUS55JyAFrwEMgYtJH8uLR3B2/spacious-modern-dance-studio-with-polish-1774607707106-6bdaad40.png",
          alt: "Dance Studio",
        },
        {
          type: "text",
          content: " Fifa Club",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="inline-image"
      useInvertedBackground={false}
      features={[
        {
          id: 1,
          title: "Street Dance",
          description: "High energy street choreography.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_39wUS55JyAFrwEMgYtJH8uLR3B2/close-up-action-shot-of-a-dance-class-fo-1774607707713-5ec63b02.png?_wi=1",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_39wUS55JyAFrwEMgYtJH8uLR3B2/a-high-energy-dynamic-shot-of-dancers-in-1774607706812-4945d988.png?_wi=2",
          },
        },
        {
          id: 2,
          title: "Contemporary",
          description: "Expressive movements, refined technique.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_39wUS55JyAFrwEMgYtJH8uLR3B2/close-up-action-shot-of-a-dance-class-fo-1774607707713-5ec63b02.png?_wi=2",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_39wUS55JyAFrwEMgYtJH8uLR3B2/a-high-energy-dynamic-shot-of-dancers-in-1774607706812-4945d988.png?_wi=3",
          },
        },
        {
          id: 3,
          title: "Club Hip-Hop",
          description: "The best beats, the freshest moves.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_39wUS55JyAFrwEMgYtJH8uLR3B2/close-up-action-shot-of-a-dance-class-fo-1774607707713-5ec63b02.png?_wi=3",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_39wUS55JyAFrwEMgYtJH8uLR3B2/a-high-energy-dynamic-shot-of-dancers-in-1774607706812-4945d988.png?_wi=4",
          },
        },
      ]}
      showStepNumbers={true}
      title="Master Every Style"
      description="From street dance to contemporary, our classes are designed to elevate your performance."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Alex R.",
          role: "Student",
          company: "Fifa Member",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_39wUS55JyAFrwEMgYtJH8uLR3B2/blurred-abstract-dance-motion-lights-dar-1774607706442-bb2649cf.png",
        },
        {
          id: "2",
          name: "Maria K.",
          role: "Dancer",
          company: "Fifa Member",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_39wUS55JyAFrwEMgYtJH8uLR3B2/close-up-of-disco-club-lights-colorful-b-1774607707595-a39e732d.png",
        },
        {
          id: "3",
          name: "James L.",
          role: "Instructor",
          company: "Fifa Member",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_39wUS55JyAFrwEMgYtJH8uLR3B2/minimalist-dark-dance-studio-walls-cinem-1774607706429-45a47b49.png",
        },
        {
          id: "4",
          name: "Chloe B.",
          role: "Enthusiast",
          company: "Fifa Member",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_39wUS55JyAFrwEMgYtJH8uLR3B2/dance-floor-patterns-modern-club-high-co-1774607706481-35c2c18c.png",
        },
      ]}
      title="Stories from the Dance Floor"
      description="Hear what our passionate community says about Fifa."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-animated",
      }}
      tag="Get Started"
      title="Ready to Dance?"
      description="Sign up for our newsletter to get updates on class schedules and special events."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Club",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Classes",
              href: "#features",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Fifa"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
