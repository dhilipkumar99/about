/*
 *  SITE CONTENT: edit this file to change projects and links.
 *  (The hero text lives in index.html.)
 *
 *  Each project becomes one browser window in the grid, in this order.
 *  To add one: drop a 1000×575 screenshot in assets/shots/ (or run
 *  ./scripts/capture.sh <id> <url>) and add an object below.
 */
window.SITE = {
  name: "Dhilip Raman",
  monogram: "dr",
  github: "https://github.com/dhilipkumar99",
  // Optional: set to a mailto: or a contact page and it appears in the nav + footer.
  contact: "",
  // Optional: a link to a PDF résumé, e.g. "assets/resume.pdf".
  resume: "",

  projects: [
    {
      id: "bridgeatlas",
      title: "BridgeAtlas",
      url: "https://dhilipkumar99.github.io/bridgeatlas/",
      blurb: "Look up a gene or disease: curated evidence beside results from NASA's BridgeRNA model.",
    },
    {
      id: "visihealth",
      title: "VisiHealth",
      url: "https://calplans.cic-dc.com/",
      blurb: "Enter your medicines and see which California health plans cover them.",
    },
    {
      id: "brainiact",
      title: "Brainiact",
      url: "https://dhilipkumar99.github.io/brainiact/",
      blurb: "A 3D brain for the classroom, explored with a virtual scalpel.",
    },
    {
      id: "understandingfood",
      title: "UnderstandingFood",
      url: "https://dhilipkumar99.github.io/understandingfood/",
      blurb: "Pick a food and follow its nutrients through the body to the molecules they become.",
    },
    {
      id: "ligandbrain",
      title: "LigandBrain",
      url: "https://dhilipkumar99.github.io/ligandbrain/",
      blurb: "A 3D atlas of 19 brain receptors and transporters, and the drugs that target them.",
    },
    {
      id: "prolocbrain",
      title: "ProLocBrain",
      url: "https://dhilipkumar99.github.io/prolocbrain/",
      blurb: "Trace a protein from its structure to the cell types and brain regions that express it.",
    },
    {
      id: "synapsesimulator",
      title: "SynapseSimulator",
      url: "https://dhilipkumar99.github.io/SynapseSimulator/",
      blurb: "Tune excitatory and inhibitory synapses in a spiking neural network, in the browser.",
    },
    {
      id: "jonestown",
      title: "Jonestown",
      url: "https://jonestown.vercel.app/",
      blurb: "A multiplayer social deduction game of faith and betrayal.",
    },
    {
      id: "buildingin3d",
      title: "BuildingIn3D",
      url: "https://dhilipkumar99.github.io/dnd3d/",
      blurb: "Turns top-down floor plans and terrain maps into 3D particle battle maps.",
    },
  ],

  toolbox: ["Python", "JavaScript", "TypeScript", "React", "Tailwind", "GitHub Pages"],
};
