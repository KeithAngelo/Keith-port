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
  { title: "House of Hur Offline Channel Design", type: "Graphics", driveLinks: ["https://drive.google.com/file/d/16VQVqn5zEEFOtB4fX0dEmPiVpDNOhAxj/view?usp=sharing", "https://drive.google.com/file/d/1Lf22B2GrNGND7pu1DCEpIyvDc-d15Q4m/view?usp=drive_link", "https://drive.google.com/file/d/1qySiHSwkFKWYHJYiqxODnnNwhb5Iy9z3/view?usp=drive_link", "https://drive.google.com/file/d/1NNgdeoX1CEqp9Q30YHSCU3vSkxYdGk_H/view?usp=drive_link", "https://drive.google.com/file/d/1q2dtdgh8uoGVjRzm8W1q25OqzS3iPgSF/view?usp=sharing", "https://drive.google.com/file/d/1JrA8-MVSF3a5-zo6v2F0mo2WaGm_zBOL/view?usp=drive_link", "https://drive.google.com/file/d/1GQNRgv_C7RzE9n76CRTN7v-iCSEKMWmq/view?usp=drive_link", "https://drive.google.com/file/d/1veEWw0C5sh5PZAmH0DI922zzhrfNqDdO/view?usp=drive_link"], ...projectImages("Graphics/House of Hur Offline Channel Design", "House of Hur Offline Channel Design", ["png", "png", "png", "png", "png", "png", "jpeg", "jpeg"]) },
  { title: "Hydrava Graphic Design", type: "Social media and E commerce", driveLinks: ["", "", "", "", "", "", "", "", "", ""], ...projectImages("Graphics/Hydrava Graphic Design", "Hydrava Graphic Design", ["png", "png", "png", "png", "png", "png", "png", "png", "png", "png"]) },
  // Short-form videos: paste a YouTube URL in youtube, or a direct MP4/WebM URL in video
  { title: "Ovrload Ad", type: "Short form videos", image: "", youtube: "https://www.youtube.com/shorts/LCn9slxwmTs", link: "", video: "" },
  { title: "Speakable Reel", type: "Short form videos", image: "", youtube: "https://youtube.com/shorts/MJHE-nbcBNk?feature=share", link: "", video: "" },
  { title: "BOJ Meta Ad 1", type: "Short form videos", image: "", youtube: "https://youtube.com/shorts/uF2yFB3WiIg?feature=share", link: "", video: "" },
  { title: "BOJ Meta Ad 2", type: "Short form videos", image: "", youtube: "https://youtube.com/shorts/mWGHLs5VH44?feature=share", link: "", video: "" },
  { title: "BOJ Awards Highlight Reel", type: "Short form videos", image: "", youtube: "https://youtube.com/shorts/qdZAaY9yMVU?feature=share", link: "", video: "" },
  { title: "BOJ Watsons Event Reel", type: "Short form videos", image: "", youtube: "https://youtube.com/shorts/bn_UzKnrMg0?feature=share", link: "", video: "" },
  { title: "House of Hur Watsons Event Reel", type: "Short form videos", image: "", youtube: "https://youtube.com/shorts/v36DHscrdWM", link: "", video: "" },
  // Long-form videos
  { title: "ASEP CELLs Research Highlights", type: "Long form videos", image: "", youtube: "https://www.youtube.com/watch?v=17rjc3VIiws&t=2s", link: "", video: "" },
  { title: "CHUDD Explainer Video", type: "Long form videos", image: "", youtube: "https://www.youtube.com/watch?v=Zsedx3XxlzY", link: "", video: "" },
  { title: "Commissioned Video", type: "Long form videos", image: "", youtube: "https://www.youtube.com/watch?v=n5QDLRHAcUc&t=1s", link: "", video: "" },
  { title: "YouTube Long Form Video Animation", type: "Long form videos", image: "", youtube: "https://youtu.be/UnLnJmInN-k", link: "", video: "" },
  { title: "N7 Event Highlight Video", type: "Long form videos", image: "", youtube: "https://youtu.be/W9gytnMUFRg", link: "", video: "" },

  // Social media
  { title: "Beauty of Joseon Social Media, Meta and E-commerce", type: "Social media and E commerce", driveLinks: ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""], ...projectImages("Social Media/Beauty of Joseon Social Media, Meta and E-commerce", "Beauty of Joseon Social Media, Meta and E-commerce", ["png", "png", "png", "png", "png", "png", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "png", "png", "png", "png", "png", "png", "png"]) },
  { title: "House of Hur Social Media and Email Marketing", type: "Social media and E commerce", driveLinks: ["", "", "", ""], ...projectImages("Social Media/House of Hur Social Media and Email Marketing", "House of Hur Social Media and Email Marketing", ["png", "png", "png", "png"]) },
  // Brand identity
  { title: "AA Cozy Stays", type: "Brand identity", driveLinks: ["", "", "", ""], ...projectImages("Brand Identity/AACozyStays", "AACozyStays", ["png", "png", "png", "png"]) },
  { title: "Anabolic Food Club", type: "Brand identity", driveLinks: ["", "", "", "", "", "", "", ""], ...projectImages("Brand Identity/Anabolic Food Club", "Anabolic Food Club", ["png", "png", "png", "png", "png", "png", "png", "png"]) },
  { title: "Speakable", type: "Brand identity", driveLinks: ["", "", "", "", "", ""], ...projectImages("Brand Identity/Speakable", "Speakable", ["png", "jpg", "jpg", "jpg", "jpg", "png"]) },
];
