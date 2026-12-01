// Edit your brand details here. They are used across the whole site.
export const BRAND = {
  name: "QuantAI",
  short: "Q",
  tagline: "We build intelligent digital experiences",
  site: "quantai.tech",
  email: "info@quantai.tech",
  salesEmail: "william@quantai.tech",
  whatsapp: "923416985286", // country code + number, no + or spaces
  whatsappDisplay: "+92 341 6985286",
  location: "Lahore, Pakistan",
};

// Package prices are stored in USD in src/data/catalog/*.js.
// - Show both currencies with a switch:  currencies: ["USD", "PKR"]
// - Show only one (switch disappears):   currencies: ["USD"]  or  currencies: ["PKR"]
// PKR prices are converted from USD with usdToPkr, unless a package or add-on has its own `pkr` value.
export const PRICING = {
  currencies: ["USD", "PKR"],
  defaultCurrency: "USD",
  usdToPkr: 280,
  pkrRoundTo: 500,
};
