// Sirf yahi file edit karein. Jo cheez nahi chahiye usay "" ya [] kar dein.
const portfolioData = {
  name: "Ali Raza",
  roles: ["Graphic Designer", "Video Editor", "Website Developer"],
  tagline: "I design brands, edit videos and build websites for small businesses.",
  profileImage: "images/profile.jpg",
   about: "I’m a creative professional working in graphic design, video editing and website development. I help businesses and creators look good online, from logos and social media posts to engaging videos and responsive websites. I focus on clean design, clear communication and timely delivery, and I enjoy turning a client’s idea into work they’re proud to share.",

  info: {
    City: "Lahore, Pakistan",
    Email: "yourname@example.com",
    Phone: "+92 300 0000000",
    Experience: "3 years",
    Languages: "Urdu, English"
  },

  skills: ["Photoshop", "Illustrator", "Premiere Pro", "After Effects", "HTML", "CSS", "JavaScript"],

  // category se filter buttons khud bante hain
  projects: [
    { title: "Cafe brand identity", category: "Design", image: "images/project1.jpg", text: "Logo, menu and social posts.", link: "" },
    { title: "Product promo video", category: "Video", image: "images/project2.jpg", text: "30 second ad edit.", link: "https://youtube.com/" },
    { title: "Restaurant website", category: "Web", image: "images/project3.jpg", text: "Responsive one page site.", link: "https://example.com/" }
  ],

  education: [
    { title: "BS Computer Science", place: "Your University", year: "2020 – 2024" },
    { title: "Intermediate", place: "Your College", year: "2018 – 2020" }
  ],

  // link mein certificate ki image ya PDF ka path dein
  certificates: [
    { title: "Graphic Design Course", place: "Institute name", year: "2023", link: "" },
    { title: "Web Development Course", place: "Institute name", year: "2024", link: "" }
  ],

  links: {
    Facebook: "https://facebook.com/yourname",
    Instagram: "https://instagram.com/yourname",
    Fiverr: "https://fiverr.com/yourname",
    YouTube: "",
    WhatsApp: "https://wa.me/923000000000"
  }
};
