import React, { useRef, useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import {
  BURGER_ITEMS,
  CAFE_IMAGES,
  COLD_COFFEE_ITEMS,
  COMBO_OFFERS,
  FRIES_ITEMS,
  HALF_AND_HALF_PIZZA_ITEMS,
  HOT_COFFEE_ITEMS,
  MASTANI_ITEMS,
  MENU_TABS,
  MILKSHAKE_ITEMS,
  MOCKTAIL_ITEMS,
  MOMO_ITEMS,
  MenuTabId,
  PAV_BHAJI_ITEMS,
  PIZZA_ITEMS,
  SANDWICH_ITEMS,
} from '../data/cafeData';
import { SafeImage } from './SafeImage';

export const MenuSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MenuTabId>('coffee');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = MENU_TABS.length;
    let nextIndex = -1;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % total;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + total) % total;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = total - 1;

    if (nextIndex !== -1) {
      event.preventDefault();
      setActiveTab(MENU_TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="menu" className="py-section lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-accent">
              Official MB's Cafe Menu
            </span>
            <h2 className="font-headline text-headline-lg text-espresso text-balance">
              Crafted for Every Craving
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Explore our verified menu in Marathi &amp; English across 8 categories—from signature
              cold coffees and mastanis to 8-inch pizzas, burgers, grill sandwiches, and combo
              offers.
            </p>
          </div>
          <a
            href="#reservation"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-label-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-espresso self-start md:self-auto whitespace-nowrap shrink-0"
          >
            <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
            <span>Reserve a Table</span>
          </a>
        </div>

        <div className="flex flex-col gap-gutter-lg">
          <div role="tablist" aria-label="Menu categories" className="flex flex-wrap gap-2">
            {MENU_TABS.map((tab, index) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`rounded-full px-4 py-2 font-label text-label-md transition-colors duration-150 text-left sm:whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : tab.highlight
                      ? 'bg-orange-tint text-light-accent border border-cafe-orange/30 hover:bg-light-surface-container-high'
                      : 'bg-light-surface-container text-espresso hover:bg-light-surface-container-high'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab === 'coffee' && (
            <div
              role="tabpanel"
              id="panel-coffee"
              aria-labelledby="tab-coffee"
              tabIndex={0}
              className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start bg-light-surface-card rounded-lg p-gutter-lg border border-light-outline-variant/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              <div className="lg:col-span-4 aspect-[4/5] rounded-md overflow-hidden bg-light-surface-container">
                <SafeImage
                  src={CAFE_IMAGES.coldCoffee}
                  alt="MB's Cafe signature Cold Coffee with whipped cream and chocolate drizzle"
                  className="w-full h-full object-cover"
                  fallbackLabel="Signature Cold Coffee"
                />
              </div>
              <div className="lg:col-span-8 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-headline text-headline-md text-espresso">
                    Cold Coffee, Hot Coffee &amp; Tea
                  </h3>
                  <span className="rounded-xl sm:rounded-full bg-amber-tint text-espresso px-3 py-1 font-marathi text-body-sm">
                    कोल्ड कॉफी.........ही तर आमची स्पेशालिटी आहे
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="rounded-md bg-light-surface-container-low p-gutter-md flex flex-col gap-2">
                    <h4 className="font-title text-title-md text-light-primary border-b border-light-outline-variant/40 pb-1.5">
                      Cold Coffee
                    </h4>
                    {COLD_COFFEE_ITEMS.map((item) => (
                      <div key={item.name} className="flex justify-between items-baseline py-1 gap-3">
                        <span className="font-marathi text-marathi-md text-espresso">
                          {item.name}
                        </span>
                        <span className="font-label text-label-lg text-light-accent tabular-nums shrink-0">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-md bg-light-surface-container-low p-gutter-md flex flex-col gap-2">
                    <h4 className="font-title text-title-md text-light-primary border-b border-light-outline-variant/40 pb-1.5">
                      Hot Coffee &amp; Tea
                    </h4>
                    {HOT_COFFEE_ITEMS.map((item) => (
                      <div key={item.name} className="flex justify-between items-baseline py-1 gap-3">
                        <span className="font-marathi text-marathi-md text-espresso">
                          {item.name}
                        </span>
                        <span className="font-label text-label-lg text-light-accent tabular-nums shrink-0">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'mocktails' && (
            <div
              role="tabpanel"
              id="panel-mocktails"
              aria-labelledby="tab-mocktails"
              tabIndex={0}
              className="flex flex-col gap-gutter-lg bg-light-surface-card rounded-lg p-gutter-lg border border-light-outline-variant/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-headline text-headline-md text-espresso">
                  Mocktails, Milkshakes &amp; Mastani
                </h3>
                <span className="rounded-xl sm:rounded-full bg-amber-tint text-espresso px-3 py-1 font-marathi text-body-sm">
                  मिल्कशेक आणि मस्तानी ......... ही तर आमची स्पेशालिटी आहे
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                <div className="rounded-md bg-light-surface-container-low p-gutter-md flex flex-col gap-2">
                  <h4 className="font-title text-title-md text-light-secondary border-b border-light-outline-variant/40 pb-1.5">
                    Mocktails (मॉकटेल)
                  </h4>
                  {MOCKTAIL_ITEMS.map((item) => (
                    <div key={item.name} className="flex justify-between items-baseline py-1 gap-3">
                      <span className="font-marathi text-marathi-md text-espresso">{item.name}</span>
                      <span className="font-label text-label-lg text-light-accent tabular-nums shrink-0">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="rounded-md bg-light-surface-container-low p-gutter-md flex flex-col gap-2">
                  <h4 className="font-title text-title-md text-light-primary border-b border-light-outline-variant/40 pb-1.5">
                    Milkshakes (मिल्कशेक)
                  </h4>
                  {MILKSHAKE_ITEMS.map((item) => (
                    <div key={item.name} className="flex justify-between items-baseline py-1 gap-3">
                      <span className="font-marathi text-marathi-md text-espresso">{item.name}</span>
                      <span className="font-label text-label-lg text-light-accent tabular-nums shrink-0">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="rounded-md bg-light-surface-container-low p-gutter-md flex flex-col gap-2">
                  <h4 className="font-title text-title-md text-light-primary border-b border-light-outline-variant/40 pb-1.5">
                    Mastani (मस्तानी)
                  </h4>
                  {MASTANI_ITEMS.map((item) => (
                    <div key={item.name} className="flex justify-between items-baseline py-1 gap-3">
                      <span className="font-marathi text-marathi-md text-espresso">{item.name}</span>
                      <span className="font-label text-label-lg text-light-accent tabular-nums shrink-0">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'fries' && (
            <div
              role="tabpanel"
              id="panel-fries"
              aria-labelledby="tab-fries"
              tabIndex={0}
              className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start bg-light-surface-card rounded-lg p-gutter-lg border border-light-outline-variant/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              <div className="lg:col-span-4 flex flex-col gap-gutter-md">
                <div className="aspect-square rounded-md overflow-hidden bg-light-surface-container">
                  <SafeImage
                    src={CAFE_IMAGES.feastTable}
                    alt="Guests enjoying crispy momos, fries, sandwiches and pizza at MB's Cafe"
                    className="w-full h-full object-cover object-top"
                    fallbackLabel="French Fries & Momos"
                  />
                </div>
                <div className="rounded-md bg-amber-tint p-gutter-md flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-espresso">
                    With Cheese Add-on
                  </span>
                  <span className="font-label text-label-lg text-light-accent tabular-nums">
                    +₹35
                  </span>
                </div>
              </div>
              <div className="lg:col-span-8 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-headline text-headline-md text-espresso">
                    French Fries &amp; Momos
                  </h3>
                  <span className="rounded-xl sm:rounded-full bg-amber-tint text-espresso px-3 py-1 font-label text-label-sm">
                    Fries &amp; Momos · With Cheese +₹35
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <div className="rounded-md bg-light-surface-container-low p-gutter-md flex flex-col gap-2">
                    <h4 className="font-title text-title-md text-light-primary border-b border-light-outline-variant/40 pb-1.5">
                      French Fries (फ्रेंच फ्राइज)
                    </h4>
                    {FRIES_ITEMS.map((item) => (
                      <div key={item.name} className="flex justify-between items-baseline py-1 gap-3">
                        <span className="font-marathi text-marathi-md text-espresso">
                          {item.name}
                        </span>
                        <span className="font-label text-label-lg text-light-accent tabular-nums shrink-0">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-md bg-light-surface-container-low p-gutter-md flex flex-col gap-2">
                    <h4 className="font-title text-title-md text-light-secondary border-b border-light-outline-variant/40 pb-1.5">
                      Momos (मोमो)
                    </h4>
                    {MOMO_ITEMS.map((item) => (
                      <div key={item.name} className="flex justify-between items-baseline py-1 gap-3">
                        <span className="font-marathi text-marathi-md text-espresso">
                          {item.name}
                        </span>
                        <span className="font-label text-label-lg text-light-accent tabular-nums shrink-0">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pizza' && (
            <div
              role="tabpanel"
              id="panel-pizza"
              aria-labelledby="tab-pizza"
              tabIndex={0}
              className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start bg-light-surface-card rounded-lg p-gutter-lg border border-light-outline-variant/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              <div className="lg:col-span-4 flex flex-col gap-gutter-md">
                <div className="aspect-square rounded-md overflow-hidden bg-light-surface-container">
                  <SafeImage
                    src={CAFE_IMAGES.pizzaPaddles}
                    alt="Freshly baked 8-inch paneer and jalapeno pizzas at MB's Cafe"
                    className="w-full h-full object-cover"
                    fallbackLabel="8-Inch Freshly Baked Pizza"
                  />
                </div>
                <div className="aspect-square rounded-md overflow-hidden bg-light-surface-container">
                  <SafeImage
                    src={CAFE_IMAGES.pizzaBox}
                    alt="Half-and-half cheesy olive, corn and margherita pizza in box"
                    className="w-full h-full object-cover"
                    fallbackLabel="Half-and-Half Pizza"
                  />
                </div>
                <div className="rounded-md bg-amber-tint p-gutter-md flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-espresso">
                    Extra Pizza Cheese Add-on
                  </span>
                  <span className="font-label text-label-lg text-light-accent tabular-nums">
                    +₹40
                  </span>
                </div>
              </div>
              <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-headline text-headline-md text-espresso">Pizza (8 inch)</h3>
                    <span className="rounded-xl sm:rounded-full bg-amber-tint text-espresso px-3 py-1 font-marathi text-body-sm">
                      चाकण मधील सर्वात जास्त चीज़ी पिझ्झा इथेच मिळतो
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {PIZZA_ITEMS.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-md bg-light-surface-container-low p-3.5 flex justify-between items-start gap-2"
                      >
                        <div>
                          <p className="font-marathi text-marathi-md text-espresso">{item.name}</p>
                          {item.description && (
                            <p className="font-body text-body-sm text-light-on-surface-variant">
                              {item.description}
                            </p>
                          )}
                        </div>
                        <span className="font-label text-label-lg text-light-accent tabular-nums shrink-0">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-headline text-headline-sm text-espresso">
                      Half &amp; Half Pizza (8 inch)
                    </h4>
                    <span className="rounded-xl sm:rounded-full bg-orange-tint text-light-accent px-3 py-1 font-marathi text-body-sm">
                      अर्धा तुझा + अर्धा माझा = आपल्या दोघांचा पिझ्झा.
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {HALF_AND_HALF_PIZZA_ITEMS.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-md bg-light-surface-container-low p-3.5 flex justify-between items-start gap-2"
                      >
                        <div>
                          <p className="font-marathi text-marathi-md text-espresso">{item.name}</p>
                          {item.description && (
                            <p className="font-body text-body-sm text-light-on-surface-variant">
                              {item.description}
                            </p>
                          )}
                        </div>
                        <span className="font-label text-label-lg text-light-accent tabular-nums shrink-0">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pavbhaji' && (
            <div
              role="tabpanel"
              id="panel-pavbhaji"
              aria-labelledby="tab-pavbhaji"
              tabIndex={0}
              className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start bg-light-surface-card rounded-lg p-gutter-lg border border-light-outline-variant/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              <div className="lg:col-span-4 aspect-[4/5] rounded-md overflow-hidden bg-light-surface-container">
                <SafeImage
                  src={CAFE_IMAGES.storefrontFoodWall}
                  alt="MB's Cafe food showcase featuring Pav Bhaji, burgers, mocktails, sandwiches and fries"
                  className="w-full h-full object-cover"
                  fallbackLabel="Special Pav Bhaji"
                />
              </div>
              <div className="lg:col-span-8 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-headline text-headline-md text-espresso">
                    Special Pav Bhaji (स्पेशल पावभाजी)
                  </h3>
                  <span className="rounded-xl sm:rounded-full bg-amber-tint text-espresso px-3 py-1 font-marathi text-body-sm">
                    बटर आणि मसाला, खवय्यांचा खरा जिव्हाळा!
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {PAV_BHAJI_ITEMS.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-md bg-light-surface-container-low p-gutter-md flex justify-between items-center gap-3"
                    >
                      <span className="font-marathi text-marathi-md text-espresso">{item.name}</span>
                      <span className="font-label text-label-lg text-light-accent tabular-nums shrink-0">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="rounded-full bg-amber-tint px-4 py-2 font-label text-label-md text-espresso tabular-nums">
                    With Cheese: +₹35
                  </span>
                  <span className="rounded-full bg-teal-tint px-4 py-2 font-label text-label-md text-light-secondary tabular-nums">
                    Extra Pav: ₹07
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'burgers' && (
            <div
              role="tabpanel"
              id="panel-burgers"
              aria-labelledby="tab-burgers"
              tabIndex={0}
              className="flex flex-col gap-gutter-md bg-light-surface-card rounded-lg p-gutter-lg border border-light-outline-variant/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-headline text-headline-md text-espresso">Burgers</h3>
                <span className="rounded-xl sm:rounded-full bg-amber-tint text-espresso px-3 py-1 font-marathi text-body-sm">
                  बर्गर फक्त MBs मध्येच खायचा असतो · With Cheese +₹35
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {BURGER_ITEMS.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-md bg-light-surface-container-low p-3.5 flex justify-between items-start gap-2"
                  >
                    <div>
                      <p className="font-marathi text-marathi-md text-espresso">{item.name}</p>
                      {item.description && (
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <span className="font-label text-label-lg text-light-accent tabular-nums shrink-0">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sandwiches' && (
            <div
              role="tabpanel"
              id="panel-sandwiches"
              aria-labelledby="tab-sandwiches"
              tabIndex={0}
              className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start bg-light-surface-card rounded-lg p-gutter-lg border border-light-outline-variant/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              <div className="lg:col-span-4 aspect-square rounded-md overflow-hidden bg-light-surface-container">
                <SafeImage
                  src={CAFE_IMAGES.sandwichesFries}
                  alt="Grilled club sandwiches and cheesy loaded French fries served at MB's Cafe"
                  className="w-full h-full object-cover"
                  fallbackLabel="Grill Sandwiches"
                />
              </div>
              <div className="lg:col-span-8 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-headline text-headline-md text-espresso">
                    Grill Sandwiches (ग्रील सॅण्डवीच)
                  </h3>
                  <span className="rounded-xl sm:rounded-full bg-amber-tint text-espresso px-3 py-1 font-label text-label-sm">
                    3 Bread Grill Sandwich · With Cheese +₹35
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SANDWICH_ITEMS.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-md bg-light-surface-container-low p-3.5 flex justify-between items-start gap-2"
                    >
                      <div>
                        <p className="font-marathi text-marathi-md text-espresso">{item.name}</p>
                        {item.description && (
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <span className="font-label text-label-lg text-light-accent tabular-nums shrink-0">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'combos' && (
            <div
              role="tabpanel"
              id="panel-combos"
              aria-labelledby="tab-combos"
              tabIndex={0}
              className="flex flex-col gap-gutter-md bg-orange-tint/60 rounded-lg p-gutter-lg border border-cafe-orange/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-headline text-headline-md text-espresso">
                  Special Combo Offers (स्पेशल कॉम्बो ऑफर)
                </h3>
                <span className="rounded-full bg-light-accent text-light-on-accent px-3 py-1 font-label text-label-sm">
                  Value Combos
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                {COMBO_OFFERS.map((combo) => (
                  <div
                    key={combo.label}
                    className="rounded-md bg-light-surface-card p-gutter-md flex justify-between items-center gap-3"
                  >
                    <div>
                      <p className="font-label text-label-md text-light-accent">{combo.label}</p>
                      <p className="font-marathi text-marathi-md text-espresso">{combo.items}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block font-body text-body-sm text-light-on-surface-variant line-through tabular-nums">
                        <span className="sr-only">Original price </span>
                        {combo.originalPrice}
                      </span>
                      <span className="font-headline text-headline-sm text-light-accent tabular-nums">
                        <span className="sr-only">Offer price </span>
                        {combo.offerPrice}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-gutter-md pt-2">
                <span className="rounded-full bg-light-surface-card px-4 py-2 font-label text-label-md text-espresso tabular-nums">
                  Extra Pizza Cheese: ₹40
                </span>
                <span className="rounded-full bg-light-surface-card px-4 py-2 font-label text-label-md text-espresso tabular-nums">
                  Burger / Sandwich / Fries / Momos With Cheese: ₹35
                </span>
                <span className="rounded-full bg-light-surface-card px-4 py-2 font-label text-label-md text-espresso tabular-nums">
                  Extra Pav: ₹07
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
