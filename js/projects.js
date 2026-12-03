/*
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — the only file you need to edit to add work.
 * ─────────────────────────────────────────────────────────────
 *
 *  FEATURED  → the big header square at the top of the page.
 *  PROJECTS  → the 3×3 grid, filled left-to-right, top-to-bottom.
 *              Each grid position has its own look (see TILE LOOKS).
 *              Empty positions show a "coming soon" card in that look.
 *
 *  To add a site:
 *    1. Add an object to PROJECTS below.
 *    2. (Optional) grab a screenshot:  ./scripts/capture.sh <name> <url>
 *       and set  shot: "assets/shots/<name>.jpg"
 *
 *  TILE LOOKS (by position, or force one with  tile: "<look>"):
 *    1 folio    yellow, big script title
 *    2 photo    screenshot with a caption bar
 *    3 badge    chevron paper with a black round badge
 *    4 noir     black, spaced caps + monogram
 *    5 kraft    kraft paper, line icon + huge condensed title
 *    6 coral    coral, line icon + script title
 *    7 mint     mint, big number + condensed title
 *    8 card     taupe card with "form" fields
 *    9 tablet   wood table, tablet showing the screenshot
 */

window.SITE = {
  name: "Dhilip Kumar",
  monogram: "dk",
  role: "software engineer",
  github: "https://github.com/dhilipkumar99",
  // Optional: set to a mailto: or a contact page and it appears in the nav + footer.
  contact: "",
  // Optional: a link to a PDF résumé, e.g. "assets/resume.pdf".
  resume: "",

  featured: {
    title: "BridgeAtlas",
    url: "https://dhilipkumar99.github.io/bridgeatlas/",
    tagline: "gene & disease lookup",
    blurb:
      "Curated evidence next to precomputed views from NASA's BridgeRNA transcriptome foundation model.",
    shot: "assets/shots/bridgeatlas.jpg",
    tags: ["genes", "diseases", "BridgeRNA", "Open Targets", "STRING"],
  },

  projects: [
    {
      title: "VisiHealth",
      url: "https://calplans.cic-dc.com/",
      tagline: "find a plan that covers your medicines",
      blurb:
        "Type in your medicines and see which California health plans cover them: Covered California, Medicare and Medi-Cal.",
      shot: "assets/shots/visihealth.jpg",
      shotTall: "assets/shots/visihealth-tablet.jpg",
    },
    // { title: "Next Project", url: "https://…", tagline: "one-line pitch", shot: "assets/shots/next.jpg" },
  ],

  // The "our clients" strip from the design, reused as a toolbox row. Edit freely.
  toolbox: ["Python", "JavaScript", "TypeScript", "React", "Tailwind", "GitHub Pages"],
};
