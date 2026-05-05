"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Award, Pizza, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="blurBottom"
        cardStyle="gradient-bordered"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Menu",
          id: "products",
        },
        {
          name: "About",
          id: "about",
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
      brandName="Mascalzoni Romani"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "radial-gradient",
      }}
      title="Real Roman Pizza. No Compromise."
      description="Crispy, generous, and unforgettable—loved by locals and discovered by travelers. Experience authentic Roman pizzeria culture without tourist markup pricing."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/woman-with-beer-eating-olives_23-2147680959.jpg",
          alt: "Local resident",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-ready-eat_23-2148899024.jpg",
          alt: "Satisfied visitor",
        },
        {
          src: "http://img.b2bpic.net/free-photo/photo-mixed-race-young-family-couple-have-tasty-dish_273609-44915.jpg",
          alt: "Food lover",
        },
        {
          src: "http://img.b2bpic.net/free-photo/friends-eating-pizza-medium-shot_23-2149872407.jpg",
          alt: "Rome explorer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/attractive-hipster-dressed-leather-jacket-eating-vegan-burger_613910-508.jpg",
          alt: "Happy diner",
        },
      ]}
      buttons={[
        {
          text: "See the Menu",
          href: "#products",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "100% Authentic",
        },
        {
          type: "text",
          text: "Wood-Fired",
        },
        {
          type: "text",
          text: "Locally Sourced",
        },
        {
          type: "text",
          text: "Roman Tradition",
        },
        {
          type: "text",
          text: "No Tourist Traps",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="A Legacy of Roman Hospitality"
      metrics={[
        {
          icon: Award,
          label: "Years in Rome",
          value: "25+",
        },
        {
          icon: Users,
          label: "Happy Diners",
          value: "100k+",
        },
        {
          icon: Pizza,
          label: "Pizzas Baked",
          value: "500k+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="highlights" data-section="highlights">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Farm to Oven",
          description: "Local ingredients, locally sourced.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-making-bread_23-2148544837.jpg",
        },
        {
          title: "Roman Crust",
          description: "Perfectly thin, crispy, and light.",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-pizza-outdoors_23-2150900972.jpg",
        },
        {
          title: "Warm Welcomes",
          description: "You are family from the first slice.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-fried-chicken-with-baked-potatoes-wooden-board-glass-red-wine-table_140725-12806.jpg",
        },
      ]}
      title="The Mascalzoni Way"
      description="We don't just bake pizza; we honor the history and passion of Rome."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Margherita",
          price: "€9.00",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-pizza-caesar_140725-12438.jpg",
        },
        {
          id: "p2",
          name: "Diavola",
          price: "€11.00",
          imageSrc: "http://img.b2bpic.net/free-photo/pizza-with-meat-pieces-tomato_140725-44256.jpg",
        },
        {
          id: "p3",
          name: "Quattro Formaggi",
          price: "€12.00",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-pizza-near-sauce-bacon_23-2147772126.jpg",
        },
        {
          id: "p4",
          name: "Prosciutto",
          price: "€13.00",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-neapolitan-pizza-board-with-cherry-tomatoes-free-space-text_78826-2829.jpg",
        },
        {
          id: "p5",
          name: "Capricciosa",
          price: "€12.50",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-delicious-sliced-pizza-with-parmesan_23-2148753766.jpg",
        },
        {
          id: "p6",
          name: "Marinara",
          price: "€8.00",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-baked-pizza-with-cheese-light_140725-78053.jpg",
        },
      ]}
      title="Authentic Pizzas"
      description="Hand-stretched, stone-fired, and pure joy."
    />
  </div>

  <div id="socialproof" data-section="socialproof">
      <SocialProofOne
      textboxLayout="split"
      useInvertedBackground={false}
      names={[
        "The Roman Review",
        "Gastronomy Monthly",
        "Traveller's Choice",
        "Pizza World",
        "Local Flavors",
        "Rome Daily",
        "Authentic Rome Guide",
      ]}
      title="Featured In"
      description="Recognized by culinary travelers and local guides."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Elena R.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-mother-daughter-side-view_23-2149854624.jpg",
        },
        {
          id: "t2",
          name: "Mark D.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-beautiful-woman-her-handsome-boyfriend-happy-cheerful-family-couple-cheering-with-glasses-red-wine-their-date-restaurant-they-drinking-alcohol-veranda-cafe-street_158538-23977.jpg",
        },
        {
          id: "t3",
          name: "Sophie L.",
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-couple-toasting-ham-home-kitchen-romantic-time_496169-388.jpg",
        },
        {
          id: "t4",
          name: "James P.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-people-clinking-glasses_23-2149366450.jpg",
        },
        {
          id: "t5",
          name: "Marco G.",
          imageSrc: "http://img.b2bpic.net/free-photo/photo-satisfied-teenage-girl-with-dark-healthy-skin-enjoys-delicious-meal-holds-piece-pizza_273609-18724.jpg",
        },
      ]}
      cardTitle="Loved by All"
      cardTag="Reviews"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do I need a reservation?",
          content: "We are walk-in friendly and welcome everyone warmly.",
        },
        {
          id: "f2",
          title: "Are you a tourist trap?",
          content: "Absolutely not. We pride ourselves on local prices and quality.",
        },
        {
          id: "f3",
          title: "Do you offer vegan options?",
          content: "Yes, we have delicious dairy-free alternatives.",
        },
      ]}
      sideTitle="Commonly Asked"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Visit Us"
      title="Ready for a Slice?"
      description="Find us in the heart of Rome. We're open every day for an authentic experience."
      imageSrc="http://img.b2bpic.net/free-photo/detail-basilica-de-santa-maria-alicante_1398-4602.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#products",
            },
          ],
        },
        {
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Mascalzoni Romani"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
