// افتح الكتاب
const book = document.getElementById("book");

book.addEventListener("click", () => {
  book.classList.add("open");
});


// EmailJS
emailjs.init("48pfulJVLK7HzYiQm"); // حط المفتاح تبعك

const form = document.getElementById("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const btn = form.querySelector("button");

  btn.innerText = " Sending...";
  btn.disabled = true;

  emailjs.sendForm("service_r2bxrs3", "template_xippwr8", form)
    .then(() => {
      btn.innerText = " Done  ✅";
      form.reset();

      setTimeout(() => {
        btn.innerText = "Send ✨";
        btn.disabled = false;
      }, 2500);
    })
    .catch(() => {
      btn.innerText = " Eror ❌";
      btn.disabled = false;
    });
});


