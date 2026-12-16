import type { SidebarInfoTemplate, SidebarInfoSubgroupTemplate, SidebarYeargroupTemplate } from ".";

const SNIPPETS: SidebarInfoSubgroupTemplate = {
  text: 'Snippet(s)',
  collapsible: true,
  icon: 'fa-brands fa-css3-alt',
  subPath: 'snippets-css',
  children: [
    "rounded-corners", // 2009-09-05
    "simple-and-nice-blockquote-styling", // 2009-09-04
    "using-font-face-in-css", // 2009-08-10
    // END: 2012
  ],
}

const ALMANEC_PROPERTIES: SidebarInfoSubgroupTemplate = { 
  text: 'Almanec',
  collapsible: true,
  icon: 'iconfont icon-css-tricks',
  subPath: 'almanac-properties',
  children: [
    // END: 2012
    // END: a
    "animation", // 2024-09-09
    // END: a
    "color", // 2011-09-05
    // END: c
    // END: d
    // END: d
    // END: fpyozm
  ],
}


const Y2026: SidebarYeargroupTemplate = {
  text: '2026',
  collapsible: true,
  children: [
    // END: 2026
    "scrollytelling-css-animation-timelines", // 2026-12-1
    "random-css-shapes", // 2026-12-07
    "css-text-overflow-strings", // 2026-12-04
    "expanded-font-fallbacks", // 2026-12-02
    "css-timeline-scope-multiple-carousels", // 2026-11-30
    "css-style-queries-as-conditional-modifiers", // 2026-11-25
    "using-frontend-fallbacks", // 2026-11-23
    "andy-clarke-standout-designs-for-the-web-interview", // 2026-11-20

    "css-random-function-polyfill", // 2026-08-31
    "whats-important-18", // 2026-08-31
    "creating-web-widgets-using-the-document-picture-in-picture-api", // 2026-08-27
    "microlighter-syntax-highlighter", // 2026-08-25
    "wordpress-php-block-registration", // 2026-08-24
    "resolved-css-class-prefix-selector", // 2026-08-21
    "css-navigation-matching-early-days", // 2026-08-19
    "dark-mode-toggles-two-states-are-enough", // 2026-08-17
    "whats-important-17", // 2026-08-14
    "blocked-aria-hidden-fix", // 2026-08-12
    "animating-css-border-image", // 2026-08-10
    "smashingconf-freiburg-2026-september-7-10", // 2026-08-10
    "using-and-styling-the-dialog-element", // 2026-08-07
    "2026-state-of-css-devs-surveys", // 2026-08-06
    "css-gap-decorations-now-available", // 2026-08-03
    "get-ready-for-the-powerful-css-border-shape-property", // 2026-07-31
    "whats-important-16", // 2026-07-31
    "whats-important-15", // 2026-07-15
    "whats-important-14", // 2026-06-30
    "css-states-and-javascript-events", // 2026-06-29
    "scroll-driven-animations-opposing-scroll-directions", // 2026-06-22
    "css-scroll-triggered-animations-first-look", // 2026-06-19
    "the-siren-song-of-arianotify", // 2026-06-17
    "prop-for-that", // 2026-06-16
    "whats-important-13", // 2026-06-15
    "why-isnt-my-3d-view-transition-working", // 2026-06-12
    "creating-memorable-web-experiences-a-modern-css-toolkit", // 2026-06-10
    "scroll-driven-scroll-triggered-scroll-states-and-view-transitions", // 2026-06-08
    "another-stab-at-the-perfect-css-pie-chart-sans-javascript", // 2026-06-04
    "astro-markdown-component-utility-any-framework", // 2026-06-01
    "whats-important-12", // 2026-05-29
    "revealing-text-with-css-letter-spacing", // 2026-05-27
    "technical-writing-in-the-ai-age", // 2026-05-26
    "cross-document-view-transitions-part-2", // 2026-05-25
    "the-state-of-css-centering-in-2026", // 2026-05-22
    "stack-overflow-when-we-stop-asking", // 2026-05-20
    "cross-document-view-transitions-part-1", // 2026-05-18
    "whats-important-11", // 2026-05-15
    "computing-and-displaying-discounted-prices-in-css", // 2026-05-14
    "soon-we-can-finally-banish-javascript-to-the-shadowrealm", // 2026-05-12
    "using-css-corner-shape-for-folded-corners", // 2026-05-08
    "a-scrollytelling-gift-for-mum-on-mothers-day-2026", // 2026-05-07
    "googles-prompt-api", // 2026-05-06
    "zigzag-css-grid-layouts", // 2026-05-06
    "fixed-height-cards-more-fragile-than-they-look", // 2026-05-04
    "whats-important-10", // 2026-05-01
    "the-importance-of-native-randomness-in-css", // 2026-04-30
    "using-nonexistent-nth-letter-selector-now", // 2026-04-27
    "recreating-apples-vision-pro-animation-in-css", // 2026-04-23
    "astro-markdown-component", // 2026-04-22
    "markdown-astro", // 2026-04-20
    "whats-important-9", // 2026-04-17
    "the-javascript-module-system-architecture", // 2026-04-16
    "the-radio-state-machine", // 2026-04-14
    "7-view-transitions-recipes-to-try", // 2026-04-13
    "selecting-a-date-range-in-css", // 2026-04-09
    "alternatives-to-the-important-keyword", // 2026-04-07
    "css-multi-column-layout-wrapping-features", // 2026-04-06
    "complex-css-shapes-with-shape-function", // 2026-04-02
    "front-end-april-fools-top-10", // 2026-04-01
    "css-olfactive-api", // 2026-04-01
    "whats-important-8", // 2026-03-31
    "form-automation-tips-for-happier-user-and-clients", // 2026-03-30
    "generative-ui-notes", // 2026-03-26
    "experimenting-with-scroll-driven-corner-shape-animations", // 2026-03-23
    "javascript-for-everyone-destructuring", // 2026-03-20
    "whats-important-7", // 2026-03-16
    "4-reasons-that-make-tailwind-great-for-building-layouts", // 2026-03-16
    "abusing-customizable-selects", // 2026-03-11
    "the-value-of-z-index", // 2026-03-09
    "the-different-ways-to-select-html-in-css", // 2026-03-05
    "popover-api-or-dialog-api-which-to-choose", // 2026-03-02
    "whats-important-6", // 2026-02-27
    "yet-another-way-to-center-an-absolute-element", // 2026-02-27
    "an-exploit-in-css", // 2026-02-25
    "a-complete-guide-to-bookmarklets", // 2026-02-25
    "loading-smarter-svg-vs-raster-loaders-in-modern-web-design", // 2026-02-23
    "potentially-coming-to-a-browser-near-you", // 2026-02-20
    "distinguishing-components-and-utilities-in-tailwind", // 2026-02-18
    "spiral-scrollytelling-in-css-with-sibling-index", // 2026-02-17
    "interop-2026", // 2026-02-17
    "whats-important-5", // 2026-02-13
    "making-a-responsive-pyramidal-grid-with-modern-css", // 2026-02-12
    "approximating-contrast-color-with-other-css-features", // 2026-02-11
    "trying-to-make-the-perfect-pie-chart-in-css", // 2026-02-09
    "css-bar-charts-using-modern-functions", // 2026-02-05
    "no-hassle-visual-code-theming-publishing-an-extension", // 2026-02-03
    "no-hassle-visual-studio-code-theming-building-an-extension", // 2026-02-02
    "whats-important-4", // 2026-01-30
    "how-to-style-the-new-search-text-and-other-highlight-pseudo-elements", // 2026-01-28
    "relicss", // 2026-01-28
    "there-is-no-need-to-trap-focus-on-a-dialog-element", // 2026-01-26
    "responsive-hexagon-grid-using-modern-css", // 2026-01-23
    "open-props-custom-media-recipes", // 2026-01-24
    "i-learned-the-first-rule-of-aria-the-hard-way", // 2026-01-21
    "http-archive-2025-web-almanac", // 2026-01-16
    "whats-important-3", // 2026-01-15
    "playing-with-codepen-slidevars", // 2026-01-14
    "postcard-from-web-directions-dev-summit-2025", // 2025-01-12
    "future-css-drag-and-maybe-dragged-image", // 2025-01-07
  ]
}

const Y2025: SidebarYeargroupTemplate = {
  text: '2025',
  collapsible: true,
  children: [
    // END: 2025
    "whats-important-2", // 2025-12-31
    "text-decoration-inset-is-like-padding-for-text-decorations", // 2025-12-22
    "masonry-layout-is-now-grid-lanes", // 2025-12-19
    "search-css-tricks-raycast-extension", // 2025-12-18
    "responsive-list-of-avatars-using-modern-css-part-2", // 2025-12-17
    "whats-important-1", // 2025-12-16
    "toon-title-text-generator", // 2025-12-15
    "responsive-list-of-avatars-using-modern-css-part-1", // 2025-12-15
    "what-else-could-container-queries-query", // 2025-12-12
    "creating-scroll-based-animations-in-full-view", // 2025-12-10
    "css-wrapped-2025", // 2025-12-09
    "fit-width-text-in-1-line-of-css", // 2025-12-09
    "that-time-i-tried-explaining-html-and-css-to-my-5-year-old-niece", // 2025-12-08
    "html-web-components-proposal-from-1998", // 2025-12-05
    "getting-creative-with-the-measure", // 2025-12-04
    "scrollytelling-on-steroids-with-scroll-state-queries", // 2025-12-02
    "prevent-a-page-from-scrolling-while-a-dialog-is-open", // 2025-12-01
    "on-inheriting-and-sharing-property-values", // 2025-11-24
    "should-we-even-have-closed", // 2025-11-20
    "the-most-hated-css-feature-asin-acos-atan-and-atan2", // 2025-11-17
    "the-range-syntax-has-come-to-container-style-queries-and-if", // 2025-11-13
    "headings-semantics-fluidity-and-styling-oh-my", // 2025-11-10
    "explaining-the-accessible-benefits-of-using-semantic-html-elements", // 2025-11-06
    "the-most-hated-css-feature-tan", // 2025-11-03
    "getting-creative-with-small-screens", // 2025-10-29
    "pure-css-tabs-with-details-grid-and-subgrid", // 2025-10-27
    "css-animations-that-leverage-the-parent-child-relationship", // 2025-10-24
    "an-introduction-to-javascript-expressions", // 2025-10-22
    "building-a-honeypot-field-that-works", // 2025-10-20
    "sequential-linear-animation-with-n-elements", // 2025-10-15
    "masonry-watching-a-css-feature-evolve", // 2025-10-15
    "we-completely-missed-width-height-stretch", // 2025-10-10
    "getting-creative-with-shape-outside", // 2025-10-06
    "css-typed-arithmetic", // 2025-09-30
    "touring-new-css-features-in-safari-26", // 2025-09-29
    "recreating-gmails-google-gemini-animation", // 2025-09-26
    "the-most-hated-css-feature-cos-and-sin", // 2025-09-15
    "what-can-we-actually-do-with-corner-shape", // 2025-09-12
    "composition-in-css", // 2025-09-08
    "what-you-need-to-know-about-css-color-interpolation", // 2025-09-05
    "should-the-css-light-dark-function-support-more-than-light-and-dark-values", // 2025-09-02
    "css-elevator-a-pure-css-state-machine-with-floor-navigation", // 2025-08-29
    "a-radio-button-shopping-cart-trick", // 2025-08-27
    "getting-creative-with-images-in-long-form-content", // 2025-08-25
    "3d-layered-text-interactivity-and-dynamism", // 2025-08-22
    "3d-layered-text-motion-and-variations", // 2025-08-22
    "3d-layered-text-the-basics", // 2025-08-22
    "covering-hiddenuntil-found", // 2025-08-15
    "getting-creative-with-quotes", // 205-08-11
    "we-might-need-something-between-root-and-relative-css-units-for-base-elements", // 2025-08-13
    "bringing-back-parallax-with-scroll-driven-css-animations", // 2025-08-06
    "thinking-deeply-about-theming-and-color-naming", // 2025-08-04
    "keeping-article-demos-alive-when-third-party-apis-die", // 2025-07-30
    "making-a-masonry-layout-that-works-today", // 2025-07-28
    "how-to-discover-a-css-trick", // 2025-07-25
    "a-first-look-at-the-interest-invoker-api-for-hover-triggered-popovers", // 2025-07-23
    "a-primer-on-focus-trapping", // 2025-07-22
    "getting-creative-with-versal-letters", // 2025-07-18
    "getting-clarity-on-apples-liquid-glass", // 2025-07-17
    "better-css-shapes-using-shape-part-4-close-and-move", // 2205-07-07
    "css-blob-recipes", // 2025-06-27
    "better-css-shapes-using-shape-part-3-curves", // 2025-06-06
    "getting-creative-with-html-dialog", // 2025-06-03
    "better-css-shapes-using-shape-part-2-more-on-arcs", // 2025-05-30
    "better-css-shapes-using-shape-part-1-lines-and-arcs", // 2025-05-23
    "guide-svg-animations-smil", // 2025-03-28
    "revisiting-css-border-image", // 2025-03-21
    "applying-the-web-dev-mindset-to-dealing-with-life-challenges", // 2025-02-24
    "toe-dipping-into-view-transitions", // 2025-02-21
    "revisiting-css-multi-column-layout", // 2025-01-27
  ],
}

const Y2024: SidebarYeargroupTemplate = {
  text: '2024',
  collapsible: true,
  children: [
    // END: 2024
    "hash-tag-links-padding", // 2024-12-20
    "a-complete-guide-to-css-media-queries", // 2024-12-19
    "css-container-queries", // 2024-09-26
  ],
}

const Y2023: SidebarYeargroupTemplate = {
  text: '2023',
  collapsible: true,
  children: [
    // END: 2023
    "define-array-colors-css", // 2023-07-28
  ],
}

const Y2022: SidebarYeargroupTemplate = {
  text: '2022',
  collapsible: true,
  children: [
    // END: 2022
    "when-do-you-use-css-columns", // 2022-08-18
    "exploring-css-grids-implicit-grid-and-auto-placement-powers", // 2022-08-01
    "single-element-loaders-going-3d", // 2022-07-01
    "single-element-loaders-the-bars", // 2022-06-24
    "single-element-loaders-the-dots", // 2022-06-17
    "single-element-loaders-the-spinner", // 2022-06-10
    "cool-hover-effects-using-background-properties", // 2022-04-27
    "quick-reminder-that-details-summary-is-the-easiest-way-ever-to-make-an-accordion", // 2022-03-07
    "css-borders-using-masks", // 2022-01-26
  ],
}

const Y2021: SidebarYeargroupTemplate = {
  text: '2021',
  collapsible: true,
  children: [
    // END: 2021
    "scroll-linked-animations-with-the-web-animations-api-waapi-and-scrolltimeline", // 2021-11-04
    "practical-use-cases-for-scroll-linked-animations-in-css-with-scroll-timelines", // 2021-07-19
    "next-gen-css-container", // 2021-05-11
    "say-hello-to-css-container-queries", // 2021-04-20
    "css-container-queries-a-first-look-and-demo", // 2021-03-29
    "all-about-floats", // 2021-03-25
    "web-components-are-easier-than-you-think", // 2021-03-08
    "exploring-property-and-its-animating-powers", // 2021-03-04
    "the-css-box-model", // 2021-02-18
    "how-to-play-and-pause-css-animations-with-css-custom-properties", // 2021-01-21
  ],
}

const Y2020: SidebarYeargroupTemplate = {
  text: '2020',
  collapsible: true,
  children: [
    // END: 2020
    "the-raven-technique-one-step-closer-to-container-queries", // 2020-11-10
    "the-css-custom-property-toggle-trick", // 2020-10-29
    "early-days-of-container-style-queries", // 2022-10-12
    "absolute-relative-fixed-positioining-how-do-they-differ", // 2020-08-13
    "absolute-positioning-inside-relative-positioning", // 2020-07-24
    "practical-css-scroll-snapping", // 2020-06-18
    "dark-mode-and-variable-fonts", // 2020-04-23
    "fixed-headers-and-jump-links-the-solution-is-scroll-margin-top", // 2020-02-21
  ],
}

const Y2019: SidebarYeargroupTemplate = {
  text: '2019',
  collapsible: true,
  children: [
    // END: 2019
    "the-origin-story-of-container-queries", // 2019-12-16
    "logical-operations-with-css-variables", // 2019-09-11
    "glitch-effect-text-images-svg", // 2019-08-21
    "introducing-css-scroll-snap-points", // 2019-07-28
    "custom-scrollbars-in-webkit", // 2019-07-15
    "gooey-effect", // 2019-02-22
  ],
}

const Y2018: SidebarYeargroupTemplate = {
  text: '2018',
  collapsible: true,
  children: [
    // END: 2018
    "what-do-you-name-color-variables", // 2018-12-07
    "understanding-the-difference-between-grid-template-and-grid-auto", // 2018-10-22
    "svg-shape-morphing-works", // 2018-08-28
    "css-logical-properties", // 2018-08-21
    "the-trick-to-viewport-units-on-mobile", // 2018-07-31
    "responsive-components-solution-container-queries-problem", // 2018-02-28
  ],
}

const Y2017: SidebarYeargroupTemplate = {
  text: '2017',
  collapsible: true,
  children: [
    // END: 2017
    "dont-overthink-it-grids", // 2017-12-28
    "collection-interesting-facts-css-grid-layout", // 2017-07-21
    "position-sticky-2", // 2017-06-21
    "autoprefixer", // 2017-04-13
    "creating-non-rectangular-headers", // 2017-02-14
    "the-css-ah-ha-moment", // 2017-02-10
    "introduction-reduced-motion-media-query", // 2017-02-10
    "animating-svg-css", // 2017-01-07
    "eliminate-jumps-in-horizontal-centering-by-forcing-a-scroll-bar", // 2017-01-05
  ],
}

const Y2016: SidebarYeargroupTemplate = {
  text: '2016',
  collapsible: true,
  children: [
    // END: 2016
    "probably-dont-base64-svg", // 2016-07-25
    "international-box-sizing-awareness-day", // 2016-03-04
  ],
}

const Y2015: SidebarYeargroupTemplate = {
  text: '2015',
  collapsible: true,
  children: [
    // END: 2015
    "the-at-rules-of-css", // 2015-05-12
    "box-sizing", // 2015-05-06
  ],
}

const Y2014: SidebarYeargroupTemplate = {
  text: '2014',
  collapsible: true,
  children: [
    // END: 2014
    "shape-blobbing-css", // 2014-10-28
    "inheriting-box-sizing-probably-slightly-better-best-practice", // 2014-09-23
  ],
}

const Y2013: SidebarYeargroupTemplate = {
  text: '2013',
  collapsible: true,
  children: [
    // END: 2013
    "css-wishlist", // 2013-01-25
    "the-css-overflow-property", // 2013-08-06
  ],
}

const Y2012: SidebarYeargroupTemplate = {
  text: '2012',
  collapsible: true,
  children: [
    // END: 2012
    "a-line-in-the-sand", // 2012-10-19
  ],
}

const Y2011: SidebarYeargroupTemplate = {
  text: '2011',
  collapsible: true,
  children: [
    // END: 2011
    "the-checkbox-hack", // 2011-12-21
    "tabs-with-round-out-borders", // 2011-09-04
  ],
}

const Y2010: SidebarYeargroupTemplate = {
  text: '2010',
  collapsible: true,
  children: [
    // END: 2010
  ],
}

const Y2009: SidebarYeargroupTemplate = {
  text: '2009',
  collapsible: true,
  children: [
    // END: 2009
  ],
}

const Y2008: SidebarYeargroupTemplate = {
  text: '2008',
  collapsible: true,
  children: [
    // END: 2008
    "better-email-links-featuring-css-attribute-selectors", // 2008
  ],
}

const Y2007: SidebarYeargroupTemplate = {
  text: '2007',
  collapsible: true,
  children: [
    // END: 2007
    "better-ordered-lists-using-simple-php-and-css", // 2007-10-27
  ],
}


export const template: SidebarInfoTemplate = {
  name: "css-tricks.com",
  faviconPath: "https://css-tricks.com/favicon.svg",
  linksMap: new Map([
    [
    "css",[
      "better-ordered-lists-using-simple-php-and-css", // 2007-10-27
      // END: 2007css
      // END: 2008css
      // END: 2009css
      // END: 2010css
      "tabs-with-round-out-borders", // 2011-09-04
      "the-checkbox-hack", // 2011-12-21
      // END: 2011css
      "a-line-in-the-sand", // 2012-10-19
      // END: 2012css
      "css-wishlist", // 2013-01-25
      "the-css-overflow-property", // 2013-08-06
      // END: 2013css
      "inheriting-box-sizing-probably-slightly-better-best-practice", // 2014-09-23
      "shape-blobbing-css", // 2014-10-28
      // END: 2014css
      "box-sizing", // 2015-05-06
      "the-at-rules-of-css", // 2015-05-12
      // END: 2015css
      "international-box-sizing-awareness-day", // 2016-03-04
      "probably-dont-base64-svg", // 2016-07-25
      // END: 2016css
      "eliminate-jumps-in-horizontal-centering-by-forcing-a-scroll-bar", // 2017-01-05
      "animating-svg-css", // 2017-01-07
      "the-css-ah-ha-moment", // 2017-02-10
      "introduction-reduced-motion-media-query", // 2017-02-10
      "creating-non-rectangular-headers", // 2017-02-14
      "autoprefixer", // 2017-04-13
      "position-sticky-2", // 2017-06-21
      "collection-interesting-facts-css-grid-layout", // 2017-07-21
      "dont-overthink-it-grids", // 2017-12-28
      // END: 2017css
      "responsive-components-solution-container-queries-problem", // 2018-02-28
      "the-trick-to-viewport-units-on-mobile", // 2018-07-31
      "css-logical-properties", // 2018-08-21
      "svg-shape-morphing-works", // 2018-08-28
      "understanding-the-difference-between-grid-template-and-grid-auto", // 2018-10-22
      "what-do-you-name-color-variables", // 2018-12-07
      // END: 2018css
      "gooey-effect", // 2019-02-22
      "custom-scrollbars-in-webkit", // 2019-07-15
      "introducing-css-scroll-snap-points", // 2019-07-28
      "glitch-effect-text-images-svg", // 2019-08-21
      "logical-operations-with-css-variables", // 2019-09-11
      "the-origin-story-of-container-queries", // 2019-12-16
      // END: 2019css
      "fixed-headers-and-jump-links-the-solution-is-scroll-margin-top", // 2020-02-21
      "dark-mode-and-variable-fonts", // 2020-04-23
      "practical-css-scroll-snapping", // 2020-06-18
      "absolute-positioning-inside-relative-positioning", // 2020-07-24
      "absolute-relative-fixed-positioining-how-do-they-differ", // 2020-08-13
      "the-css-custom-property-toggle-trick", // 2020-10-29
      "the-raven-technique-one-step-closer-to-container-queries", // 2020-11-10
      // END: 2020css
      "how-to-play-and-pause-css-animations-with-css-custom-properties", // 2021-01-21
      "the-css-box-model", // 2021-02-18
      "exploring-property-and-its-animating-powers", // 2021-03-04
      "web-components-are-easier-than-you-think", // 2021-03-08
      "all-about-floats", // 2021-03-25
      "css-container-queries-a-first-look-and-demo", // 2021-03-29
      "say-hello-to-css-container-queries", // 2021-04-20
      "next-gen-css-container", // 2021-05-11
      "practical-use-cases-for-scroll-linked-animations-in-css-with-scroll-timelines", // 2021-07-19
      // END: 2021css
      "css-borders-using-masks", // 2022-01-26
      "quick-reminder-that-details-summary-is-the-easiest-way-ever-to-make-an-accordion", // 2022-03-07
      "cool-hover-effects-using-background-properties", // 2022-04-27
      "single-element-loaders-the-spinner", // 2022-06-10
      "single-element-loaders-the-dots", // 2022-06-17
      "single-element-loaders-the-bars", // 2022-06-24
      "single-element-loaders-going-3d", // 2022-07-01
      "exploring-css-grids-implicit-grid-and-auto-placement-powers", // 2022-08-01
      "when-do-you-use-css-columns", // 2022-08-18
      "early-days-of-container-style-queries", // 2022-10-12
      // END: 2022css
      "define-array-colors-css", // 2023-07-28
      // END: 2023css
      "css-container-queries", // 2024-09-26
      "a-complete-guide-to-css-media-queries", // 2024-12-19
      "hash-tag-links-padding", // 2024-12-20
      // END: 2024css
      "revisiting-css-multi-column-layout", // 2025-01-27
      "toe-dipping-into-view-transitions", // 2025-02-21
      "applying-the-web-dev-mindset-to-dealing-with-life-challenges", // 2025-02-24
      "revisiting-css-border-image", // 2025-03-21
      "guide-svg-animations-smil", // 2025-03-28
      "better-css-shapes-using-shape-part-1-lines-and-arcs", // 2025-05-23
      "better-css-shapes-using-shape-part-2-more-on-arcs", // 2025-05-30
      "getting-creative-with-html-dialog", // 2025-06-03
      "better-css-shapes-using-shape-part-3-curves", // 2025-06-06
      "css-blob-recipes", // 2025-06-27
      "better-css-shapes-using-shape-part-4-close-and-move", // 2205-07-07
      "getting-clarity-on-apples-liquid-glass", // 2025-07-17
      "getting-creative-with-versal-letters", // 2025-07-18
      "a-first-look-at-the-interest-invoker-api-for-hover-triggered-popovers", // 2025-07-23
      "how-to-discover-a-css-trick", // 2025-07-25
      "making-a-masonry-layout-that-works-today", // 2025-07-28
      "thinking-deeply-about-theming-and-color-naming", // 2025-08-04
      "bringing-back-parallax-with-scroll-driven-css-animations", // 2025-08-06
      "we-might-need-something-between-root-and-relative-css-units-for-base-elements", // 2025-08-13
      "getting-creative-with-quotes", // 205-08-11
      "covering-hiddenuntil-found", // 2025-08-15
      "3d-layered-text-the-basics", // 2025-08-22
      "3d-layered-text-motion-and-variations", // 2025-08-22
      "3d-layered-text-interactivity-and-dynamism", // 2025-08-22
      "getting-creative-with-images-in-long-form-content", // 2025-08-25
      "a-radio-button-shopping-cart-trick", // 2025-08-27
      "css-elevator-a-pure-css-state-machine-with-floor-navigation", // 2025-08-29
      "should-the-css-light-dark-function-support-more-than-light-and-dark-values", // 2025-09-02
      "what-you-need-to-know-about-css-color-interpolation", // 2025-09-05
      "composition-in-css", // 2025-09-08
      "what-can-we-actually-do-with-corner-shape", // 2025-09-12
      "the-most-hated-css-feature-cos-and-sin", // 2025-09-15
      "recreating-gmails-google-gemini-animation", // 2025-09-26
      "css-typed-arithmetic", // 2025-09-30
      "touring-new-css-features-in-safari-26", // 2025-09-29
      "getting-creative-with-shape-outside", // 2025-10-06
      "we-completely-missed-width-height-stretch", // 2025-10-10
      "sequential-linear-animation-with-n-elements", // 2025-10-15
      "css-animations-that-leverage-the-parent-child-relationship", // 2025-10-24
      "pure-css-tabs-with-details-grid-and-subgrid", // 2025-10-27
      "getting-creative-with-small-screens", // 2025-10-29
      "the-most-hated-css-feature-tan", // 2025-11-03
      "explaining-the-accessible-benefits-of-using-semantic-html-elements", // 2025-11-06
      "headings-semantics-fluidity-and-styling-oh-my", // 2025-11-10
      "the-range-syntax-has-come-to-container-style-queries-and-if", // 2025-11-13
      "the-most-hated-css-feature-asin-acos-atan-and-atan2", // 2025-11-17
      "should-we-even-have-closed", // 2025-11-20
      "on-inheriting-and-sharing-property-values", // 2025-11-24
      "prevent-a-page-from-scrolling-while-a-dialog-is-open", // 2025-12-01
      "scrollytelling-on-steroids-with-scroll-state-queries", // 2025-12-02
      "getting-creative-with-the-measure", // 2025-12-04
      "that-time-i-tried-explaining-html-and-css-to-my-5-year-old-niece", // 2025-12-08
      "fit-width-text-in-1-line-of-css", // 2025-12-09
      "creating-scroll-based-animations-in-full-view", // 2025-12-10
      "responsive-list-of-avatars-using-modern-css-part-1", // 2025-12-15
      "toon-title-text-generator", // 2025-12-15
      "whats-important-1", // 2025-12-16
      "responsive-list-of-avatars-using-modern-css-part-2", // 2025-12-17
      "search-css-tricks-raycast-extension", // 2025-12-18
      "masonry-layout-is-now-grid-lanes", // 2025-12-19
      "text-decoration-inset-is-like-padding-for-text-decorations", // 2025-12-22
      "whats-important-2", // 2025-12-31
      // END: 2025css
      "future-css-drag-and-maybe-dragged-image", // 2025-01-07
      "postcard-from-web-directions-dev-summit-2025", // 2025-01-12
      "playing-with-codepen-slidevars", // 2026-01-14
      "whats-important-3", // 2026-01-15
      "open-props-custom-media-recipes", // 2026-01-24
      "responsive-hexagon-grid-using-modern-css", // 2026-01-23
      "relicss", // 2026-01-28
      "how-to-style-the-new-search-text-and-other-highlight-pseudo-elements", // 2026-01-28
      "whats-important-4", // 2026-01-30
      "no-hassle-visual-studio-code-theming-building-an-extension", // 2026-02-02
      "no-hassle-visual-code-theming-publishing-an-extension", // 2026-02-03
      "css-bar-charts-using-modern-functions", // 2026-02-05
      "trying-to-make-the-perfect-pie-chart-in-css", // 2026-02-09
      "approximating-contrast-color-with-other-css-features", // 2026-02-11
      "whats-important-5", // 2026-02-13
      "interop-2026", // 2026-02-17
      "spiral-scrollytelling-in-css-with-sibling-index", // 2026-02-17
      "potentially-coming-to-a-browser-near-you", // 2026-02-20
      "loading-smarter-svg-vs-raster-loaders-in-modern-web-design", // 2026-02-23
      "an-exploit-in-css", // 2026-02-25
      "yet-another-way-to-center-an-absolute-element", // 2026-02-27
      "popover-api-or-dialog-api-which-to-choose", // 2026-03-02
      "the-different-ways-to-select-html-in-css", // 2026-03-05
      "the-value-of-z-index", // 2026-03-09
      "abusing-customizable-selects", // 2026-03-11
      "whats-important-7", // 2026-03-16
      "experimenting-with-scroll-driven-corner-shape-animations", // 2026-03-23
      "whats-important-8", // 2026-03-31
      "css-olfactive-api", // 2026-04-01
      "complex-css-shapes-with-shape-function", // 2026-04-02
      "css-multi-column-layout-wrapping-features", // 2026-04-06
      "selecting-a-date-range-in-css", // 2026-04-09
      "7-view-transitions-recipes-to-try", // 2026-04-13
      "the-radio-state-machine", // 2026-04-14
      "whats-important-9", // 2026-04-17
      "recreating-apples-vision-pro-animation-in-css", // 2026-04-23
      "using-nonexistent-nth-letter-selector-now", // 2026-04-27
      "the-importance-of-native-randomness-in-css", // 2026-04-30
      "whats-important-10", // 2026-05-01
      "fixed-height-cards-more-fragile-than-they-look", // 2026-05-04
      "zigzag-css-grid-layouts", // 2026-05-06
      "a-scrollytelling-gift-for-mum-on-mothers-day-2026", // 2026-05-07
      "using-css-corner-shape-for-folded-corners", // 2026-05-08
      "computing-and-displaying-discounted-prices-in-css", // 2026-05-14
      "whats-important-11", // 2026-05-15
      "cross-document-view-transitions-part-1", // 2026-05-18
      "the-state-of-css-centering-in-2026", // 2026-05-22
      "cross-document-view-transitions-part-2", // 2026-05-25
      "revealing-text-with-css-letter-spacing", // 2026-05-27
      "whats-important-12", // 2026-05-29
      "another-stab-at-the-perfect-css-pie-chart-sans-javascript", // 2026-06-04
      "scroll-driven-scroll-triggered-scroll-states-and-view-transitions", // 2026-06-08
      "creating-memorable-web-experiences-a-modern-css-toolkit", // 2026-06-10
      "why-isnt-my-3d-view-transition-working", // 2026-06-12
      "whats-important-13", // 2026-06-15
      "prop-for-that", // 2026-06-16
      "css-scroll-triggered-animations-first-look", // 2026-06-19
      "scroll-driven-animations-opposing-scroll-directions", // 2026-06-22
      "css-states-and-javascript-events", // 2026-06-29
      "whats-important-14", // 2026-06-30
      "whats-important-15", // 2026-07-15
      "whats-important-16", // 2026-07-31
      "get-ready-for-the-powerful-css-border-shape-property", // 2026-07-31
      "2026-state-of-css-devs-surveys", // 2026-08-06
      "using-and-styling-the-dialog-element", // 2026-08-07
      "smashingconf-freiburg-2026-september-7-10", // 2026-08-10
      "animating-css-border-image", // 2026-08-10
      "blocked-aria-hidden-fix", // 2026-08-12
      "whats-important-17", // 2026-08-14
      "dark-mode-toggles-two-states-are-enough", // 2026-08-17
      "css-navigation-matching-early-days", // 2026-08-19
      "resolved-css-class-prefix-selector", // 2026-08-21
      "microlighter-syntax-highlighter", // 2026-08-25
      "whats-important-18", // 2026-08-31
      "css-random-function-polyfill", // 2026-08-31

      "using-frontend-fallbacks", // 2026-11-23
      "css-timeline-scope-multiple-carousels", // 2026-11-30
      "expanded-font-fallbacks", // 2026-12-02
      "css-text-overflow-strings", // 2026-12-04
      "random-css-shapes", // 2026-12-07
      // END: 2026css
      // END: css
    ]],[
    "css-tailwind",[
      "distinguishing-components-and-utilities-in-tailwind", // 2026-02-18
      "4-reasons-that-make-tailwind-great-for-building-layouts", // 2026-03-16
      // END: 2026css-tailwind
      // END: css-tailwind
    ]],[
    "js-react",[
      "blocked-aria-hidden-fix", // 2026-08-12
      // END: 2026js-react
      // END: js-react
    ]],[
    "js-vue",[
      "blocked-aria-hidden-fix", // 2026-08-12
      // END: 2026js-vue
      // END: js-vue
    ]],[
    "js-astro",[
      "building-a-honeypot-field-that-works", // 2025-10-20
      // END: 2025js-astro
      "markdown-astro", // 2026-04-20
      "astro-markdown-component", // 2026-04-22
      "astro-markdown-component-utility-any-framework", // 2026-06-01
      // END: 2026js-astro
      // END: js-astro
    ]],[
    "js-node",[
      "a-primer-on-focus-trapping", // 2025-07-22
      // END: 2025js-node
      "the-javascript-module-system-architecture", // 2026-04-16
      "css-random-function-polyfill", // 2026-08-31
      // END: 2026js-node
      // END: js-node
    ]],[
    "js",[
      "how-to-play-and-pause-css-animations-with-css-custom-properties", // 2021-01-21
      "web-components-are-easier-than-you-think", // 2021-03-08
      "scroll-linked-animations-with-the-web-animations-api-waapi-and-scrolltimeline", // 2021-11-04
      // END: 2021js
      // END: 2022js
      // END: 2023js
      // END: 2024js
      "making-a-masonry-layout-that-works-today", // 2025-07-28
      "keeping-article-demos-alive-when-third-party-apis-die", // 2025-07-30
      "thinking-deeply-about-theming-and-color-naming", // 2025-08-04
      
      "an-introduction-to-javascript-expressions", // 2025-10-22
      // END: 2025js
      "future-css-drag-and-maybe-dragged-image", // 2025-01-07
      "a-complete-guide-to-bookmarklets", // 2026-02-25
      "javascript-for-everyone-destructuring", // 2026-03-20
      "form-automation-tips-for-happier-user-and-clients", // 2026-03-30
      "using-nonexistent-nth-letter-selector-now", // 2026-04-27
      "a-scrollytelling-gift-for-mum-on-mothers-day-2026", // 2026-05-07
      "soon-we-can-finally-banish-javascript-to-the-shadowrealm", // 2026-05-12
      "cross-document-view-transitions-part-1", // 2026-05-18
      "another-stab-at-the-perfect-css-pie-chart-sans-javascript", // 2026-06-04
      "the-siren-song-of-arianotify", // 2026-06-17
      "css-states-and-javascript-events", // 2026-06-29
      "using-and-styling-the-dialog-element", // 2026-08-07
      "creating-web-widgets-using-the-document-picture-in-picture-api", // 2026-08-27

      "using-frontend-fallbacks", // 2026-11-23
      // END: 2026js
      // END: js
    ]],[
    "php",[
      "better-ordered-lists-using-simple-php-and-css", // 2007-10-27
      // END: 2007php
      // END: 2008php
      // END: 2009php
      // END: 2010php
      // END: 2011php
      // END: 2012php
      // END: 2013php
      // END: 2014php
      // END: 2015php
      // END: 2016php
      // END: 2017php
      // END: 2018php
      // END: 2019php
      // END: 2020php
      // END: 2021php
      // END: 2022php
      // END: 2023php
      // END: 2024php
      "toe-dipping-into-view-transitions", // 2025-02-21
      // END: 2025php
      // END: php
    ]],[
    "php-wordpress",[
      "wordpress-php-block-registration", // 2026-08-24
      // END: 2025php-wordpress
      // END: php-wordpress
    ]],[
    "security",[
      // END: 2025security
      "an-exploit-in-css", // 2026-02-25
      // END: 2026security
      // END: security
    ]],[
    "chrome", [
      // END: 2025chrome
      "googles-prompt-api", // 2026-05-06
      // END: 2026chrome
      // END: chrome
    ]],[
    "safari", [
      "touring-new-css-features-in-safari-26", // 2025-09-29
      // END: 2025safari
      // END: safari
    ]],[
    "vscode", [
      // END: 2017vscode
      // END: 2018vscode
      // END: 2019vscode
      // END: 2020vscode
      // END: 2021vscode
      // END: 2022vscode
      // END: 2023vscode
      // END: 2024vscode
      // END: 2025vscode
      "no-hassle-visual-studio-code-theming-building-an-extension", // 2026-02-02
      // END: 2026vscode
      // END: vscode
    ]],[
    "llm", [
      // END: 2017llm
      // END: 2018llm
      // END: 2019llm
      // END: 2020llm
      // END: 2021llm
      // END: 2022llm
      // END: 2023llm
      // END: 2024llm
      // END: 2025llm
      "generative-ui-notes", // 2026-03-26
      "googles-prompt-api", // 2026-05-06
      // END: 2026llm
      // END: llm
    ]],[
    "ai", [
      "stack-overflow-when-we-stop-asking", // 2026-05-20
      "technical-writing-in-the-ai-age", // 2026-05-26
      // END: 2026ai
      // END: ai
    ]],[
    "system-design", [
      // END: 2017system-design
      // END: 2018system-design
      // END: 2019system-design
      // END: 2020system-design
      // END: 2021system-design
      // END: 2022system-design
      // END: 2023system-design
      // END: 2024system-design
      // END: 2025system-design
      "generative-ui-notes", // 2026-03-26
      "front-end-april-fools-top-10", // 2026-04-01
      "the-javascript-module-system-architecture", // 2026-04-16
      "andy-clarke-standout-designs-for-the-web-interview", // 2026-11-20
      // END: 2026system-design
      // END: system-design
    ]],[
    "all", [
      "guides",
      ALMANEC_PROPERTIES,
      SNIPPETS,
      Y2026,
      Y2025,
      Y2024,
      Y2023,
      Y2022,
      Y2021,
      Y2020,
      Y2019,
      Y2018,
      Y2017,
      Y2016,
      Y2015,
      Y2014,
      Y2013,
      Y2012,
      Y2011,
      Y2010,
      Y2009,
      Y2008,
      Y2007,
    ]]
  ])
}