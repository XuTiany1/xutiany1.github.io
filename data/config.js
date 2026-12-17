/* ============================================================
   CONFIG — who you are, what the site looks like.
   ============================================================ */

const CONFIG = {

  // ---- name (first name renders bold, last name light) ----
  firstName: "Tianyi",
  lastName: "Xu",

  // ---- profile photo ----
  photo: "assets/img/profile_pic/profile_pic.JPG",

  // ---- accent color: one value re-themes the whole site ----
  accent: "#c62828",

  // ---- bio: one string per paragraph, HTML links are fine ----
  bio: [
    `I am a <b>fourth-year undergraduate</b> at <a href="https://www.mcgill.ca/">McGill University</a> pursuing Joint Honours Mathematics and Computer Science. I am fortunate to work with <a href="https://dadelani.github.io/index.html">Prof. David Adelani</a> at <a href="https://mila.quebec/en">Mila</a> and <a href="https://mcgill-nlp.github.io/">McGill NLP</a>.`,

    `My research interests lie at the intersection of <b>reasoning, efficient foundation models, and continual learning</b>. I am particularly interested in how model architectures and training data shape the capabilities models acquire, and how we can reliably evaluate whether these capabilities generalize to unfamiliar tasks.`,

    `My long-term goal is to build foundation models that can <b>continually improve from experience under limited computational resources</b>.`,

    `Previously, I was a research intern at <a href="https://www.qualcomm.com/research/artificial-intelligence">Qualcomm AI Research</a>, supervised by <a href="https://scholar.google.com/citations?view_op=list_works&hl=en&user=1U3vbI0AAAAJ">Dr. Xiaopeng Zhang</a>, where I worked on efficient and personalized on-device speech recognition. I also worked on continual learning with <a href="https://isabeaups.github.io/">Prof. Isabeau Prémont-Schwarz</a> at McGill.`,

    `<b style="color: var(--accent, #c62828)">I am currently applying for PhD programs starting in Fall 2027!</b>`,

    `Outside of research, I enjoy 🏸, 𓌉◯𓇋, and fingerstyle guitar!`
  ],

  // ---- footer icons: set any to "" to hide it ----
  social: {
    email:    "tianyi.xu2@mail.mcgill.ca",
    //github:   "https://github.com/yourusername",
    scholar:  "https://scholar.google.com/citations?user=crQVBLoAAAAJ&hl=en",
    //x:  "",
    linkedin: "https://www.linkedin.com/in/tianyixucs/"
  },

  // ---- section behavior ----
  newsHeading: "Updates",   // label in the news card header
  newsVisible: 4,           // how many updates show before "Show all"
  showNews: true            // set false to hide the whole news card
};