const dropdownBtn = document.getElementById('languageDropdown');

    // Function to apply selected language
    function applyLanguage(lang, flag, bodyClass) {
      // Update dropdown button
      dropdownBtn.innerHTML = `<img src="${flag}" class="me-2 flag-icon" alt="${lang}"> ${lang}`;

      // Update body class
      document.body.classList.remove('english', 'arabic');
      if (bodyClass) {
        document.body.classList.add(bodyClass);
      }

      // Update all translatable text
      document.querySelectorAll("[data-en]").forEach(el => {
        if (bodyClass === "arabic") {
          el.textContent = el.getAttribute("data-ar");
        } else {
          el.textContent = el.getAttribute("data-en");
        }
      });
    }

    // Restore language from localStorage on page load
    document.addEventListener("DOMContentLoaded", () => {
      const savedLang = localStorage.getItem("lang");
      const savedFlag = localStorage.getItem("flag");
      const savedClass = localStorage.getItem("bodyClass");

      if (savedLang && savedFlag && savedClass) {
        applyLanguage(savedLang, savedFlag, savedClass);
      } else {
        // default = English
        applyLanguage("English", "assets/images/english.png", "english");
      }
    });

    // Change language on click
    document.querySelectorAll('.dropdown-item').forEach(item => {
      item.addEventListener('click', function (e) {
        e.preventDefault();

        const lang = this.getAttribute('data-lang');
        const flag = this.getAttribute('data-flag');
        const bodyClass = this.getAttribute('data-class');

        applyLanguage(lang, flag, bodyClass);

        // Save choice
        localStorage.setItem("lang", lang);
        localStorage.setItem("flag", flag);
        localStorage.setItem("bodyClass", bodyClass);
      });
    });


    // ////////////////////////

   document.addEventListener("DOMContentLoaded", function () {
  function splitText(element) {
    let text = element.innerHTML;
    element.innerHTML = "";

    let delay = 0;

    text.split("").forEach(function (char) {
      let span = document.createElement("span");

      if (char === " ") {
        span.innerHTML = "&nbsp;";
      } else if (char === "\n") {
        element.appendChild(document.createElement("br"));
        return;
      } else {
        span.textContent = char;
      }

      span.style.transitionDelay = delay + "ms";
      delay += 40;

      element.appendChild(span);
    });
  }

  function animateWhenVisible(element) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          let spans = element.querySelectorAll("span");
          spans.forEach(function (span) {
            span.classList.add("red");
          });
          observer.unobserve(element);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(element);
  }

  const heading = document.getElementById("heading");
  const paragraph = document.getElementById("paragraph");

  splitText(heading);
  splitText(paragraph);

  animateWhenVisible(heading);
  animateWhenVisible(paragraph);

});
        // ///////////////

document.addEventListener("DOMContentLoaded", function(){

  const path = document.getElementById("routePath");
  const icon = document.getElementById("movingIcon");

  const length = path.getTotalLength();
  let progress = 0;

  function move(){
    progress += 2;
    if(progress > length){
      progress = 0;
    }

    const point = path.getPointAtLength(progress);
    icon.style.left = point.x + "px";
    icon.style.top = point.y + "px";

    requestAnimationFrame(move);
  }

  move();
});