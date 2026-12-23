document.addEventListener("DOMContentLoaded", function () {
  const imgs = [
    "images/dubistfit6.JPG",
    "images/Jury_ONE-YEAR-THIRTY-SECONDS_01.JPG",
    "images/Jury_Stereotype-Thread_04.JPG",
    "images/MoW_2.7.1.png",
    "images/radio2.png"
  ];

  const randomImg = imgs[Math.floor(Math.random() * imgs.length)];

  document.body.style.backgroundImage = `url("${randomImg}")`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundAttachment = "fixed";
  
});


  const colors = [
    "#ef0b0b",
    "#dea411",
    "#e87792",
    "#0eb1e8",
    "#54f011",
    "#ff7300"
  ];

  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  document.documentElement.style.setProperty("--fg", randomColor);
  document.documentElement.style.setProperty("--link", randomColor);
  document.documentElement.style.setProperty("--marquee-bg", `${randomColor}D5`);

const marquee = document.querySelector(".marquee-content");
if (marquee) {
  marquee.innerHTML += marquee.innerHTML;
}