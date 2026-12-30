
(() => {
  const switcher = document.getElementById("langSwitch");
  const year = document.getElementById("year");

  year.textContent = new Date().getFullYear();

  let language = "en";

  const setLanguage = (next) => {
    language = next;
    document.documentElement.lang = language;
    document.documentElement.dir =
      language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-en][data-ar]")
      .forEach((element) => {
        element.innerHTML = element.dataset[language];
      });

    switcher.textContent =
      language === "en" ? "عربي" : "English";

    document.title = language === "en"
      ? "SSZH – Shadow Strike Zero Hour | Official Website"
      : "SSZH – شادو سترايك: ساعة الصفر | الموقع الرسمي";
  };

  switcher.addEventListener("click", () => {
    setLanguage(language === "en" ? "ar" : "en");
  });

  setLanguage("en");
})();
