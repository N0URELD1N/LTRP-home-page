window.addEventListener("load", function () {
  const loader = document.getElementById("loader");
  const content = document.getElementById("content");

  const randomTime = Math.floor(Math.random() * 9 + 1) * 1000;

  setTimeout(() => {
    loader.classList.add("fade-out");

    // بعد انتهاء التلاشي (1 ثانية)، نخفي العنصر
    setTimeout(() => {
      loader.style.display = "none";
      content.style.display = "block";
    }, 1000); // مدة التلاشي يجب أن تطابق transition في CSS
  }, randomTime);
});