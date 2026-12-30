// The one place for the company name and contact details.
// Change the name here and it changes on every page, title and footer.
export const site = {
  name: 'hasenpfeffer webworks',
  owner: 'Rob Snyder',
  tagline: 'Applied AI for Drupal and e-commerce',
  description:
    'Rob Snyder builds AI features for Drupal and e-commerce sites, and tests them on your own content before you pay for the full build.',
  location: 'Pennsylvania, working remotely across the US',

  // Leave a value empty and the site hides whatever depends on it.
  // The web address. With your own domain, put it in `url` and set `base` to ''.
  url: 'https://rsnyd.github.io',
  base: '/hasenpfeffer-webworks',
  email: '', // a business address
  formEndpoint: '', // the address of a form service, if you want a contact form
  github: 'https://github.com/rsnyd',
  linkedin: '',
};

// Draft material (unfinished case studies, empty reference slots) shows only
// when SHOW_DRAFTS is set: `npm run dev` and `npm run build:drafts`.
// `npm run build` makes the public site and leaves all of it out.
export const showDrafts = Boolean(process.env.SHOW_DRAFTS);
