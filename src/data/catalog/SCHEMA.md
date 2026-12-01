# Service catalog data

Each main category (the 8 services in `src/data.js`) has one file here, named after the category slug.
The file's default export is `{ benefits, subs }`.

Prices are stored in **USD**. PKR is shown using `PRICING.usdToPkr` in `src/config.js`, unless a package
or add-on sets its own `pkr` value (for local pricing). Change which currencies show in `src/config.js`.

```js
export default {
  // 4 items. Shown in the "Why choose us" block on the category page.
  benefits: [{ t: "Short title", d: "One or two plain sentences." }],

  subs: [
    {
      slug: "wordpress-websites",          // URL: /services/<category>/<slug>
      title: "WordPress Websites",          // page title, menu label
      short: "One sentence for cards and menus.",
      intro: "Two or three sentences under the page title.",
      description: ["Paragraph", "Paragraph"],   // 2-3 paragraphs
      included: ["..."],                    // 6-8 items: what the service covers
      deliverables: ["..."],                // 4-6 items: what the client receives at the end
      specs: [                              // 4-6 comparison rows, one value per package
        { label: "Pages", values: ["Up to 5", "Up to 10", "Up to 20"] },
        { label: "Blog setup", values: [false, true, true] },   // true/false shows a tick or a dash
      ],
      packages: [                           // always Basic, Standard, Premium in that order
        { name: "Basic", headline: "Starter site", desc: "One sentence.", usd: 350, delivery: 7, revisions: 2 },
        { name: "Standard", headline: "Business site", desc: "...", usd: 750, delivery: 14, revisions: 3, popular: true },
        { name: "Premium", headline: "Growth site", desc: "...", usd: 1500, delivery: 25, revisions: 5 },
      ],                                    // delivery = days; optional pkr: 95000 overrides conversion
      addons: [{ name: "Extra page", usd: 40, days: 1, note: "per page" }],   // days and note optional
      requirements: ["What the client sends before work starts"],
      faqs: [{ q: "Question?", a: "Answer." }],   // 4 items
      related: ["websites/landing-pages"],  // 3 keys "<categorySlug>/<subSlug>"
      imagePrompt: "Subject of the image only. Style is added by scripts/generate-images.mjs.",
    },
  ],
};
```
