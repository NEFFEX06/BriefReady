/**
 * Clearly labeled DEMONSTRATION data used only to showcase the BriefReady
 * layout and interactive controls before AI backend integration is connected.
 *
 * Every quote matches DEMO_REQUEST_TEXT verbatim. Unstated information is
 * explicitly marked "Not specified", and deliverables needing scope sign-off
 * default to confirmed: false.
 */

export const DEMO_REQUEST_TEXT =
  "Hi, we're launching an online store for our clothing brand and need a modern, responsive website that looks great on mobile and desktop. It should include a homepage, product listing page, product detail page, and a contact page. We'd also like customer accounts, order tracking, and online payments. We want it to feel premium, be easy for our team to manage, and launch quickly. Please send us your thoughts!";

export function createDemoAnalysis() {
  return {
    isDemo: true,
    sourceRequest: DEMO_REQUEST_TEXT,
    confirmedRequirements: [
      {
        id: "conf-1",
        summary: "Online store website for a clothing brand",
        quote: "launching an online store for our clothing brand",
        note: "Explicitly stated business type and goal.",
      },
      {
        id: "conf-2",
        summary: "Responsive design for mobile and desktop",
        quote: "responsive website that looks great on mobile and desktop",
        note: "Explicitly requires responsive layouts across screen sizes.",
      },
      {
        id: "conf-3",
        summary: "Homepage",
        quote: "a homepage",
        note: "Explicitly requested core page (sections and content not yet specified).",
      },
      {
        id: "conf-4",
        summary: "Product listing page",
        quote: "product listing page",
        note: "Explicitly requested core page (filters, sorting, and search not yet specified).",
      },
      {
        id: "conf-5",
        summary: "Product detail page",
        quote: "product detail page",
        note: "Explicitly requested core page (variants, size guides, and reviews not yet specified).",
      },
      {
        id: "conf-6",
        summary: "Contact page",
        quote: "a contact page",
        note: "Explicitly requested core page (form fields and contact channels not yet specified).",
      },
      {
        id: "conf-7",
        summary: "Customer accounts",
        quote: "customer accounts",
        note: "Explicitly requested feature (exact account features not yet defined).",
      },
      {
        id: "conf-8",
        summary: "Order tracking",
        quote: "order tracking",
        note: "Explicitly requested feature (manual status vs. courier API not yet defined).",
      },
      {
        id: "conf-9",
        summary: "Online payments",
        quote: "online payments",
        note: "Explicitly requested feature (payment gateway, currencies, and taxes not yet defined).",
      },
    ],
    unclearRequirements: [
      {
        id: "unc-1",
        summary: "Subjective visual direction",
        quote: "feel premium",
        note: "Also asks for a 'modern' site that 'looks great', with no brand guidelines, reference stores, colors, or typography provided.",
      },
      {
        id: "unc-2",
        summary: "Undefined product listing behavior",
        quote: "product listing page",
        note: "Does not specify number of products, categories, filtering (size/color/price), sorting, search, or pagination.",
      },
      {
        id: "unc-3",
        summary: "Unspecified product detail elements",
        quote: "product detail page",
        note: "Does not specify clothing sizes, color swatches, stock indicators, size charts, care details, gallery zoom, or customer reviews.",
      },
      {
        id: "unc-4",
        summary: "Undefined customer account capabilities",
        quote: "customer accounts",
        note: "Unclear whether accounts need order history, saved addresses, wishlists, password reset, social login, or if guest checkout is allowed.",
      },
      {
        id: "unc-5",
        summary: "Unspecified order tracking workflow",
        quote: "order tracking",
        note: "Unclear whether tracking shows simple internal statuses (processing/shipped/delivered) or integrates with live courier APIs and alerts.",
      },
      {
        id: "unc-6",
        summary: "Unspecified online payment requirements",
        quote: "online payments",
        note: "Does not state preferred payment gateway, accepted methods, currencies, discount codes, tax calculation, or refund handling.",
      },
      {
        id: "unc-7",
        summary: "Ambiguous team management expectations",
        quote: "be easy for our team to manage",
        note: "Does not specify preferred e-commerce platform/CMS, number of staff users, permission levels, or inventory management needs.",
      },
      {
        id: "unc-8",
        summary: "Vague launch expectation",
        quote: "launch quickly",
        note: "No target launch date, seasonal drop deadline, or phased rollout schedule provided.",
      },
    ],
    missingDecisions: [
      {
        id: "miss-1",
        summary: "Project budget and payment structure",
        note: "No budget range, fixed vs. hourly expectation, or ongoing software/transaction fee budget stated.",
      },
      {
        id: "miss-2",
        summary: "Target launch date and milestones",
        note: "Needed to determine feasibility and whether features should be delivered in phases.",
      },
      {
        id: "miss-3",
        summary: "Platform choice (hosted vs. custom)",
        note: "Not stated whether to use Shopify, WooCommerce, or a custom e-commerce stack.",
      },
      {
        id: "miss-4",
        summary: "Shipping, delivery rates, and return/exchange rules",
        note: "Missing shipping regions, carriers, free-shipping thresholds, and clothing return/exchange workflow.",
      },
      {
        id: "miss-5",
        summary: "Taxes, currencies, and invoicing rules",
        note: "Missing target selling countries, tax collection setup, and multi-currency requirements.",
      },
      {
        id: "miss-6",
        summary: "Product catalog and content readiness",
        note: "Not stated how many SKUs exist or who supplies photography, product copy, logo, brand assets, and size guides.",
      },
      {
        id: "miss-7",
        summary: "Contact page fields and support routing",
        note: "Not stated what fields the form needs, where inquiries route, or if store address/hours/social links belong on the page.",
      },
      {
        id: "miss-8",
        summary: "Legal and store policy pages",
        note: "Not stated whether privacy policy, terms of service, shipping policy, and refund policy pages are required and who supplies the text.",
      },
      {
        id: "miss-9",
        summary: "Hosting, domain, analytics, and maintenance ownership",
        note: "Not stated who owns the domain/hosting accounts, manages backups/security, or handles post-launch updates.",
      },
    ],
    deliverables: [
      {
        id: "del-1",
        title: "Responsive homepage (mobile and desktop)",
        category: "Core Pages",
        confirmed: true,
        note: "Explicitly requested. Final homepage sections and imagery still need client input.",
      },
      {
        id: "del-2",
        title: "Product listing page",
        category: "Core Pages",
        confirmed: true,
        note: "Explicitly requested. Filtering, sorting, categories, and search need confirmation.",
      },
      {
        id: "del-3",
        title: "Product detail page",
        category: "Core Pages",
        confirmed: true,
        note: "Explicitly requested. Variants, size charts, stock display, and reviews need confirmation.",
      },
      {
        id: "del-4",
        title: "Contact page",
        category: "Core Pages",
        confirmed: true,
        note: "Explicitly requested. Form fields, destination email, and spam protection need confirmation.",
      },
      {
        id: "del-5",
        title: "Customer accounts",
        category: "Commerce Features",
        confirmed: false,
        note: "Requested by client — needs confirmation on sign-in methods, saved addresses, wishlists, order history, and guest checkout.",
      },
      {
        id: "del-6",
        title: "Order tracking",
        category: "Commerce Features",
        confirmed: false,
        note: "Requested by client — needs confirmation on manual status updates vs. live courier integration and notifications.",
      },
      {
        id: "del-7",
        title: "Online payments checkout",
        category: "Commerce Features",
        confirmed: false,
        note: "Requested by client — needs confirmation on payment gateway, currencies, taxes, promo codes, and refunds.",
      },
      {
        id: "del-8",
        title: "Team admin / catalog management setup",
        category: "Operations",
        confirmed: false,
        note: "Implied by 'easy for our team to manage' — platform, staff roles, and training scope need confirmation.",
      },
      {
        id: "del-9",
        title: "Shipping, tax, and return policy configuration",
        category: "Operations",
        confirmed: false,
        note: "Not specified in request — required before live launch of a clothing store.",
      },
    ],
    clarificationQuestions: [
      {
        id: "q-1",
        category: "Scope & Catalog",
        question:
          "Roughly how many clothing products and categories will you launch with, and what filters or sorting options (size, color, price, collection) are needed on the product listing page?",
      },
      {
        id: "q-2",
        category: "Scope & Catalog",
        question:
          "On the product detail page, do you need size charts, color swatches, low-stock alerts, fabric/care instructions, or customer reviews?",
      },
      {
        id: "q-3",
        category: "Scope & Catalog",
        question:
          "What fields and contact details should appear on the contact page (e.g., inquiry form, email routing, business hours, social links)?",
      },
      {
        id: "q-4",
        category: "Accounts & Tracking",
        question:
          "Should shoppers be allowed to check out as guests, or is a customer account required to place an order?",
      },
      {
        id: "q-5",
        category: "Accounts & Tracking",
        question:
          "Which features must customer accounts include (order history, saved addresses, wishlists, returns/exchanges, social login)?",
      },
      {
        id: "q-6",
        category: "Accounts & Tracking",
        question:
          "Should order tracking use simple order statuses managed manually, or integrate with specific shipping carriers for live tracking updates and email/SMS alerts?",
      },
      {
        id: "q-7",
        category: "Payments & Shipping",
        question:
          "Which payment gateway(s) and currencies do you need, and are discount/promo codes or gift cards needed at launch?",
      },
      {
        id: "q-8",
        category: "Payments & Shipping",
        question:
          "Which regions/countries will you ship to, how should shipping rates and taxes be calculated, and what is your return/exchange policy?",
      },
      {
        id: "q-9",
        category: "Design & Content",
        question:
          "Do you have existing brand guidelines, a logo, reference websites representing the 'feel premium' look, and finalized product photos and descriptions?",
      },
      {
        id: "q-10",
        category: "Platform & Timeline",
        question:
          "Do you prefer a hosted platform (such as Shopify) or a custom build for your team to manage products and orders easily?",
      },
      {
        id: "q-11",
        category: "Platform & Timeline",
        question:
          "What exact date are you targeting for 'launch quickly', and what is the approved budget range for the project?",
      },
    ],
    brief: {
      overview:
        "Build a modern, responsive online store for a clothing brand supporting mobile and desktop shoppers. Requested pages and features include a homepage, product listing page, product detail page, contact page, customer accounts, order tracking, and online payments.",
      objectives:
        "Launch an online store for the clothing brand that presents products cleanly across mobile and desktop and is easy for the client's team to manage.",
      scope:
        "Explicitly requested: homepage, product listing page, product detail page, contact page, customer accounts, order tracking, online payments, and responsive design. Detailed feature rules, platform choice, shipping/tax setup, and legal pages remain subject to client confirmation.",
      deliverables:
        "Responsive homepage, product listing page, product detail page, contact page, customer accounts, order tracking, and online payments checkout. Admin/catalog management setup and shipping/tax configuration pending confirmation.",
      features:
        "Homepage, product listing page, product detail page, contact page, customer accounts, order tracking, online payments, responsive mobile/desktop layout. Filtering, variants, size guides, wishlists, guest checkout, carrier integrations, and promo codes require clarification.",
      constraints: "Not specified",
      timeline: "Not specified",
      responsibilities: "Not specified",
      definitionOfDone: "Not specified",
    },
  };
}

export const BRIEF_FIELDS = [
  { key: "overview", label: "Project Overview", rows: 3 },
  { key: "objectives", label: "Objectives", rows: 2 },
  { key: "scope", label: "Scope", rows: 3 },
  { key: "deliverables", label: "Deliverables", rows: 3 },
  { key: "features", label: "Features", rows: 3 },
  { key: "constraints", label: "Constraints", rows: 2 },
  { key: "timeline", label: "Timeline", rows: 2 },
  { key: "responsibilities", label: "Responsibilities", rows: 2 },
  { key: "definitionOfDone", label: "Definition of Done", rows: 2 },
];
