/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Camera,
  ExternalLink,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Navigation,
  PartyPopper,
  Phone,
  Star,
  UtensilsCrossed,
} from 'lucide-react';
import { GallerySection } from './components/GallerySection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReelShowcase } from './components/ReelShowcase';
import { ReservationSection } from './components/ReservationSection';
import { SafeImage } from './components/SafeImage';
import { CAFE_IMAGES, CAFE_INFO, POPULAR_FAVOURITES, REVIEW_SLOTS } from './data/cafeData';

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#reservation', label: 'Reserve a Table' },
  { href: '#contact', label: 'Contact & Location' },
];

export default function App() {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section id="home" className="relative overflow-hidden py-section lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center self-start rounded-full bg-orange-tint px-4 py-1.5 border border-cafe-orange/20">
                <span className="font-label text-label-md text-light-accent">
                  Manik Chowk, Chakan · Neighbourhood Café
                </span>
              </div>

              <h1 className="font-display text-display-lg text-espresso text-balance">
                Good Food. Great Moments.
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Your favourite place to enjoy delicious food, great company and memorable moments.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-6 py-3.5 font-label text-label-lg transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
                  <span>Explore Menu</span>
                </a>

                <a
                  href="#reservation"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-accent text-light-on-accent px-6 py-3.5 font-label text-label-lg transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-walnut-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  <span>Reserve a Table</span>
                </a>

                <a
                  href={`${CAFE_INFO.whatsappBase}?text=${encodeURIComponent(
                    "Hello MB's Cafe, I would like to enquire about visiting the cafe."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-surface-card text-espresso border border-light-outline px-5 py-3.5 font-label text-label-lg transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative pb-6 pl-4 sm:pl-6">
              <div className="relative rounded-t-full rounded-b-xl overflow-hidden bg-walnut-brown p-3 shadow-xl max-w-lg mx-auto lg:ml-auto">
                <div className="aspect-[4/5] max-h-[520px] w-full rounded-t-full rounded-b-lg overflow-hidden bg-light-surface-container">
                  <SafeImage
                    src={CAFE_IMAGES.heroInterior}
                    alt="MB's Cafe warm contemporary interior with walnut panels, turquoise seating, and pendant lights"
                    className="w-full h-full object-cover object-center"
                    fallbackLabel="MB's Cafe Interior"
                    loading="eager"
                  />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 bg-light-surface-card rounded-lg p-3 shadow-lg border border-light-outline-variant/50 flex items-center gap-3">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-golden-amber shrink-0 bg-light-surface-card">
                  <SafeImage
                    src={CAFE_IMAGES.logo}
                    alt="MB's Cafe illuminated sign logo"
                    className="w-full h-full object-cover scale-110"
                    fallbackLabel="MB"
                    loading="eager"
                  />
                </div>
                <div className="flex flex-col pr-2">
                  <span className="font-label text-label-lg text-espresso">MB's Cafe</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Warm Contemporary Space
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT MB'S CAFE */}
        <section id="about" className="bg-light-surface-container-low py-section lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden bg-light-surface-card p-2 shadow-md">
                <div className="aspect-[4/5] w-full rounded-md overflow-hidden bg-light-surface-container">
                  <SafeImage
                    src={CAFE_IMAGES.realInterior}
                    alt="Real MB's Cafe interior with illuminated arch, turquoise chairs, and orange banquette"
                    className="w-full h-full object-cover"
                    fallbackLabel="Inside MB's Cafe"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-light-secondary">
                  About MB's Cafe
                </span>
                <h2 className="font-headline text-headline-lg text-espresso text-balance">
                  More Than a Café. A Place to Connect.
                </h2>
              </div>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Designed around warm walnut wood panels, sunlit cream walls, turquoise seating, and
                illuminated arches, MB's Cafe brings a welcoming neighbourhood hangout to Manik
                Chowk, Chakan.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="bg-light-surface-card rounded-md p-gutter-md border border-light-outline-variant/40 flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-espresso">Brand Story</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    [Editable placeholder for the café's origin story supplied by the owner.]
                  </p>
                </div>
                <div className="bg-light-surface-card rounded-md p-gutter-md border border-light-outline-variant/40 flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-espresso">Hospitality Philosophy</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    [Editable placeholder for how MB's Cafe welcomes friends, families, and guests.]
                  </p>
                </div>
                <div className="bg-light-surface-card rounded-md p-gutter-md border border-light-outline-variant/40 flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-espresso">Dining Atmosphere</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Warm pendant lighting, comfortable turquoise chairs, and contemporary interiors
                    built for unhurried conversations.
                  </p>
                </div>
                <div className="bg-light-surface-card rounded-md p-gutter-md border border-light-outline-variant/40 flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-espresso">What Makes Us Special</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Speciality Cold Coffee, Milkshakes &amp; Mastani, loaded 8-inch pizzas, burgers,
                    grill sandwiches, and value combos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DIGITAL MENU EXPERIENCE */}
        <MenuSection />

        {/* POPULAR FAVOURITES */}
        <section id="favourites" className="bg-walnut-brown text-light-on-primary py-section lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-amber-tint">Popular Favourites</span>
              <h2 className="font-headline text-headline-lg text-warm-cream">
                Fresh from MB's Cafe Kitchen
              </h2>
              <p className="font-body text-body-md text-warm-cream/85 max-w-prose">
                Real dishes served at MB's Cafe in Chakan—speciality cold coffees, 8-inch pizzas,
                and half-and-half cheesy favourites.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {POPULAR_FAVOURITES.map((item) => (
                <article
                  key={item.title}
                  className="group bg-light-surface-card text-espresso rounded-lg overflow-hidden shadow-lg flex flex-col h-full"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden relative bg-light-surface-container">
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      fallbackLabel={item.title}
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-light-surface-card/95 text-espresso px-3 py-1 font-label text-label-sm">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-marathi text-title-md text-espresso">{item.title}</h3>
                      <span className="font-label text-label-lg text-light-accent tabular-nums shrink-0">
                        {item.price}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CAFE AMBIENCE & GALLERY */}
        <GallerySection />

        {/* CUSTOMER REVIEWS */}
        <section id="reviews" className="bg-light-surface-container-low py-section lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-light-secondary">
                  Guest Experiences
                </span>
                <h2 className="font-headline text-headline-lg text-espresso text-balance">
                  Moments Shared. Experiences Remembered.
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-balance">
                  Verified Google reviews and guest testimonials will be displayed here once
                  supplied by MB's Cafe.
                </p>
              </div>
              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 shrink-0 rounded-full bg-light-surface-card text-espresso border border-light-outline px-6 py-3 font-label text-label-lg hover:bg-light-surface-container transition-colors duration-150 self-start md:self-auto whitespace-nowrap"
              >
                <Star className="w-4 h-4 text-light-accent" aria-hidden="true" />
                <span>View on Google Maps</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {REVIEW_SLOTS.map((slot, index) => (
                <article
                  key={index}
                  className="bg-light-surface-card rounded-lg p-gutter-lg border border-light-outline-variant/40 shadow-sm flex flex-col justify-between gap-gutter-md h-full"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-golden-amber" aria-label="5-star rating slot">
                        {[0, 1, 2, 3, 4].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-4 h-4 fill-golden-amber text-golden-amber"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="font-label text-label-sm text-light-secondary bg-teal-tint px-2.5 py-1 rounded-full whitespace-nowrap">
                        Google Review Slot
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant italic">
                      “{slot.quote}”
                    </p>
                  </div>
                  <footer className="pt-3 border-t border-light-outline-variant/40 flex items-center justify-between text-body-sm">
                    <span className="font-label text-label-md text-espresso">Guest Name Slot</span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Review Date
                    </span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SPECIAL CELEBRATIONS & BEST MOMENTS VIDEO */}
        <section id="celebrations" className="py-section lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <span className="font-label text-label-md text-light-accent">
                Special Celebrations
              </span>
              <h2 className="font-headline text-headline-lg text-espresso text-balance">
                Make Your Special Moments Memorable.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Planning a birthday get-together, group hangout, or special evening at MB's Cafe?
                Enquire with our team to check seating availability and celebration decor
                arrangements.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-light-surface-container px-4 py-1.5 font-label text-label-md text-espresso">
                  Birthday Gatherings
                </span>
                <span className="rounded-full bg-light-surface-container px-4 py-1.5 font-label text-label-md text-espresso">
                  Group Tables
                </span>
                <span className="rounded-full bg-light-surface-container px-4 py-1.5 font-label text-label-md text-espresso">
                  Special Occasions
                </span>
              </div>
              <div>
                <a
                  href="#reservation"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-accent text-light-on-accent px-6 py-3.5 font-label text-label-lg hover:bg-walnut-brown transition-colors duration-150 whitespace-nowrap"
                >
                  <PartyPopper className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire for Celebrations</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden bg-light-surface-card p-2 shadow-md max-w-md mx-auto lg:ml-auto">
                <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container">
                  <SafeImage
                    src={CAFE_IMAGES.celebrationBirthday}
                    alt="Real Happy Birthday neon ring and balloon arch celebration setup at MB's Cafe"
                    className="w-full h-full object-cover object-center"
                    fallbackLabel="Birthday Celebrations at MB's Cafe"
                  />
                </div>
              </div>
            </div>
          </div>

          <ReelShowcase />
        </section>

        {/* OPENING HOURS & RESERVATION */}
        <ReservationSection />

        {/* LOCATION & DIRECTIONS */}
        <section id="contact" className="py-section lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div className="lg:col-span-5 bg-light-surface-card rounded-lg p-gutter-lg sm:p-gutter-xl border border-light-outline-variant/40 shadow-sm flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-label text-label-md text-light-secondary">Visit Us</span>
                <h2 className="font-headline text-headline-lg text-espresso">
                  Location &amp; Contact
                </h2>
                <div className="flex flex-col gap-3.5 font-body text-body-md text-light-on-surface-variant">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-light-accent mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      <strong className="text-espresso">MB's Cafe</strong>
                      <br />
                      {CAFE_INFO.address}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                    <span>
                      Mobile:{' '}
                      <a
                        href={CAFE_INFO.phoneTel}
                        className="font-label text-espresso hover:text-light-secondary tabular-nums"
                      >
                        {CAFE_INFO.phoneDisplay}
                      </a>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                    <span>
                      WhatsApp:{' '}
                      <a
                        href={`${CAFE_INFO.whatsappBase}?text=${encodeURIComponent(
                          "Hello MB's Cafe, I have an enquiry."
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-label text-espresso hover:text-light-secondary tabular-nums"
                      >
                        {CAFE_INFO.phoneDisplay}
                      </a>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Camera className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                    <span>
                      Instagram:{' '}
                      <a
                        href={CAFE_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-label text-light-secondary hover:underline"
                      >
                        {CAFE_INFO.instagramHandle}
                      </a>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={CAFE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-light-primary text-light-on-primary px-5 py-3 font-label text-label-md hover:bg-espresso transition-colors duration-150 whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>View Location</span>
                </a>
                <a
                  href={CAFE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-light-accent text-light-on-accent px-5 py-3 font-label text-label-md hover:bg-walnut-brown transition-colors duration-150 whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={CAFE_INFO.phoneTel}
                  className="inline-flex items-center gap-2 rounded-full bg-light-surface-container text-espresso px-5 py-3 font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`${CAFE_INFO.whatsappBase}?text=${encodeURIComponent(
                    "Hello MB's Cafe, please share your location."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-5 py-3 font-label text-label-md hover:bg-light-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Contact</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-lg overflow-hidden bg-light-surface-container border border-light-outline-variant/50 min-h-[340px] flex flex-col items-center justify-center p-gutter-xl text-center gap-gutter-md">
              <span className="w-16 h-16 rounded-full bg-orange-tint text-light-accent flex items-center justify-center">
                <MapIcon className="w-8 h-8" aria-hidden="true" />
              </span>
              <h3 className="font-headline text-headline-sm text-espresso">
                MB's Cafe on Google Maps
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-balance">
                {CAFE_INFO.address}
              </p>
              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-label-md hover:bg-espresso transition-colors duration-150 whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Open Google Maps Pin</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-espresso text-warm-cream pt-section pb-24">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-4 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-golden-amber shrink-0 bg-light-surface-card">
                <SafeImage
                  src={CAFE_IMAGES.logo}
                  alt="MB's Cafe logo"
                  className="w-full h-full object-cover scale-110"
                  fallbackLabel="MB"
                />
              </div>
              <div>
                <p className="font-title text-title-md text-warm-cream">MB's Cafe</p>
                <p className="font-marathi text-body-sm text-golden-amber">
                  कॅफे • Good Food. Great Moments.
                </p>
              </div>
            </div>
            <p className="font-body text-body-sm text-warm-cream/80 max-w-prose">
              Your warm contemporary neighbourhood café in Chakan, Maharashtra for great food,
              relaxed conversations, and memorable celebrations.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2">
            <h3 className="font-title text-title-md text-warm-cream mb-1">Quick Links</h3>
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-body-sm text-warm-cream/80 hover:text-golden-amber w-fit"
              >
                {link.label}
              </a>
            ))}
            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-warm-cream/80 hover:text-golden-amber w-fit"
            >
              Google Maps Directions
            </a>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2">
            <h3 className="font-title text-title-md text-warm-cream mb-1">Visit &amp; Connect</h3>
            <p className="font-body text-body-sm text-warm-cream/80">{CAFE_INFO.address}</p>
            <p className="font-body text-body-sm text-warm-cream/80 tabular-nums">
              Sun–Wed, Fri–Sat: 10:00 AM – 10:30 PM
            </p>
            <p className="font-body text-body-sm text-golden-amber tabular-nums">
              Thursday: 3:00 PM – 10:30 PM
            </p>
            <p className="font-body text-body-sm text-warm-cream/80">
              Call / WhatsApp:{' '}
              <a
                href={CAFE_INFO.phoneTel}
                className="text-warm-cream hover:text-golden-amber underline tabular-nums"
              >
                {CAFE_INFO.phoneDisplay}
              </a>
            </p>
            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-md text-golden-amber hover:underline mt-1 w-fit"
            >
              Instagram: {CAFE_INFO.instagramHandle}
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-page-margin mt-gutter-xl pt-gutter-lg border-t border-warm-cream/15 flex flex-col sm:flex-row justify-between gap-2 font-body text-body-sm text-warm-cream/70">
          <span>© 2026 MB's Cafe, Chakan. All rights reserved.</span>
          <span>Warm Contemporary Café Identity</span>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={`${CAFE_INFO.whatsappBase}?text=${encodeURIComponent(
          "Hello MB's Cafe, I have an enquiry."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MB's Cafe on WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-light-secondary text-light-on-secondary shadow-xl flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-golden-amber"
      >
        <MessageCircle className="w-6 h-6" aria-hidden="true" />
      </a>
    </div>
  );
}
