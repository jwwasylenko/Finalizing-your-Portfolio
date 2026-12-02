const projects = {
  misFITSFootwear: {
    title: "misFITS Footwear",
    type: "Product design · Brand strategy",
    description: "Brand and product leadership for an inclusive footwear concept developed in Porto.",
    image: "images/misFITSLogoWWJW.jpg",
    alt: "misFITS Footwear brand identity",
    index: "01 / 05",
  },
  Letterboxd: {
    title: "Letterboxd",
    type: "Information architecture · Design systems",
    description: "An information architecture study and redesigned design system for the film discovery platform.",
    image: "images/02 - Component Library.jpg",
    alt: "Letterboxd interface and brand study",
    index: "02 / 05",
  },
  CRSBioenterprise: {
    title: "CRS / Bioenterprise",
    type: "Content strategy · Photography",
    description: "Conference content capture designed around attention, anticipation, and the Zeigarnik effect.",
    image: "images/CRSBioenterprise.jpg",
    alt: "Bioenterprise agriculture conference photography",
    index: "03 / 05",
  },
  Mindfulicity: {
    title: "Mindfulicity",
    type: "Digital marketing · Strategy",
    description: "A focused digital marketing direction for a mindful, people-centered brand.",
    image: "images/SOCIAL MEDIA CONTENT CALENDAR.png",
    alt: "Mindfulicity brand identity",
    index: "04 / 05",
  },
  Susgrainable: {
    title: "Susgrainable",
    type: "UX strategy · Brand storytelling",
    description: "UX and digital strategy work completed with Riipen Labs for the sustainable food brand.",
    image: "images/Susgrainable FIgma FIle.png",
    alt: "Susgrainable brand identity",
    index: "05 / 05",
  },
};

const banner = document.querySelector("#banner");
const title = document.querySelector("#project");
const description = document.querySelector("#anecdotes");
const type = document.querySelector("#project-type");
const index = document.querySelector("#project-index");
const buttons = document.querySelectorAll(".project-button");

function selectProject(button) {
  const project = projects[button.id];
  if (!project || !banner || !title || !description || !type || !index) return;

  buttons.forEach((item) => {
    const isActive = item === button;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-pressed", String(isActive));
  });

  banner.classList.add("is-changing");

  window.setTimeout(() => {
    banner.src = project.image;
    banner.alt = project.alt;
    title.textContent = project.title;
    description.textContent = project.description;
    type.textContent = project.type;
    index.textContent = project.index;
    banner.classList.remove("is-changing");
  }, 160);
}

buttons.forEach((button) => {
  button.addEventListener("click", () => selectProject(button));
});
