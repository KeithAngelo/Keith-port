// EDIT THIS FILE to add your work and your email.
const EMAIL = "golez_keith@yahoo.com"; // e.g. "you@example.com"
const RESUME = ""; // after uploading your resume, write "assets/resume.pdf"

// To add a project: copy one { ... }, line, paste it, and change the text.
// image: card thumbnail; gallery: images shown when the project is opened
// driveLinks: paste one Google Drive link per gallery image, in the same order
// link: optional external page URL (YouTube, Behance...)
// video: optional direct video URL (MP4/WebM); it plays in the card
function projectImages(folder, base, extensions) {
  const gallery = extensions.map((extension, index) => ({
    image: `Portfolio Images/${folder}/${base}${index + 1}.${extension}`,
    driveLink: ""
  }));
  return { image: gallery[0].image, gallery };
}

const PROJECTS = [
  // Graphics
  { title: "App Icon Design", type: "Graphics", driveLinks: ["", "", "", "", "", ""], ...projectImages("Graphics/App Icon Design", "App Icon Design", ["png", "png", "png", "png", "png", "png"]) },
  { title: "Beauty of Joseon Offline Channel Design", type: "Graphics", driveLinks: ["", "", "", "", "", "", ""], ...projectImages("Graphics/Beauty of Joseon Offline Channel Design", "Beauty of Joseon Offline Channel Design", ["jpg", "png", "png", "png", "png", "jpeg", "png"]) },
  { title: "Celimax, IUnik, PanOxyl, Tirtir E-Commerce", type: "Social media and E commerce", driveLinks: ["", "", "", "", "", "", "", ""], ...projectImages("Graphics/Celimax, IUnik, PanOxyl, Tirtir E-Commerce", "Celimax, IUnik, PanOxyl, Tirtir E-Commerce", ["png", "png", "png", "png", "png", "png", "png", "png"]) },
  { title: "Centellian24 Offline Channel Design", type: "Graphics", driveLinks: ["", "", "", "", "", "", "", ""], ...projectImages("Graphics/Centelian24 Offline Channel Design", "Centelian24 Offline Channel Design", ["png", "png", "png", "png", "png", "png", "png", "png"]) },
  { title: "House of Hur Offline Channel Design", type: "Graphics", driveLinks: ["https://drive.google.com/file/d/16VQVqn5zEEFOtB4fX0dEmPiVpDNOhAxj/view?usp=sharing", "", "", "", "", "", "", ""], ...projectImages("Graphics/House of Hur Offline Channel Design", "House of Hur Offline Channel Design", ["png", "png", "png", "png", "png", "png", "jpeg", "jpeg"]) },
  { title: "Hydrava Graphic Design", type: "Social media and E commerce", driveLinks: ["", "", "", "", "", "", "", "", "", ""], ...projectImages("Graphics/Hydrava Graphic Design", "Hydrava Graphic Design", ["png", "png", "png", "png", "png", "png", "png", "png", "png", "png"]) },
  // Short-form videos: add a thumbnail and link, or a direct MP4/WebM URL in video
  { title: "Add your project", type: "Short form videos", image: "", link: "", video: "" },
  { title: "Add your project", type: "Short form videos", image: "", link: "", video: "" },
  { title: "Add your project", type: "Short form videos", image: "", link: "", video: "" },
  { title: "Add your project", type: "Short form videos", image: "", link: "", video: "" },
  { title: "Add your project", type: "Short form videos", image: "", link: "", video: "" },
  { title: "Add your project", type: "Short form videos", image: "", link: "", video: "" },
  // Long-form videos
  { title: "Add your project", type: "Long form videos", image: "", link: "", video: "" },
  { title: "Add your project", type: "Long form videos", image: "", link: "", video: "" },
  { title: "Add your project", type: "Long form videos", image: "", link: "", video: "" },
  { title: "Add your project", type: "Long form videos", image: "", link: "", video: "" },
  { title: "Add your project", type: "Long form videos", image: "", link: "", video: "" },
  { title: "Add your project", type: "Long form videos", image: "", link: "", video: "" },
  // Social media
  { title: "Beauty of Joseon Social Media, Meta and E-commerce", type: "Social media and E commerce", driveLinks: ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""], ...projectImages("Social Media/Beauty of Joseon Social Media, Meta and E-commerce", "Beauty of Joseon Social Media, Meta and E-commerce", ["png", "png", "png", "png", "png", "png", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "png", "png", "png", "png", "png", "png", "png"]) },
  { title: "House of Hur Social Media and Email Marketing", type: "Social media and E commerce", driveLinks: ["", "", "", "", "", ""], ...projectImages("Social Media/House of Hur Social Media and Email Marketing", "House of Hur Social Media and Email Marketing", ["jpg", "png", "png", "png", "png", "png"]) },
  // Brand identity
  { title: "AA Cozy Stays", type: "Brand identity", driveLinks: ["", "", "", ""], ...projectImages("Brand Identity/AACozyStays", "AACozyStays", ["png", "png", "png", "png"]) },
  { title: "Anabolic Food Club", type: "Brand identity", driveLinks: ["", "", "", "", "", "", "", ""], ...projectImages("Brand Identity/Anabolic Food Club", "Anabolic Food Club", ["png", "png", "png", "png", "png", "png", "png", "png"]) },
  { title: "Speakable", type: "Brand identity", driveLinks: ["", "", "", "", "", ""], ...projectImages("Brand Identity/Speakable", "Speakable", ["png", "jpg", "jpg", "jpg", "jpg", "png"]) },
];
