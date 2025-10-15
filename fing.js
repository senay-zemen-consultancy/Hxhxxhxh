const holded = document.getElementById("holded");
const h = document.getElementById("h");

holded.addEventListener("touchstart", () => {
  holdTimeout = setTimeout(() => {
   window.location.href = "https://finger-printcaa.vercel.app/";
  }, 5000);
});

