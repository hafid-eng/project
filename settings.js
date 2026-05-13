
// =======================
// 🌙 الوضع الليلي
// =======================

let themeBtn = document.getElementById("themeBtn");

// تحميل الحالة المحفوظة
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeBtn.innerHTML = "☀️";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    // حفظ الحالة
    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme", "dark");
        themeBtn.innerHTML = "☀️";
    }else{
        localStorage.setItem("theme", "light");
        themeBtn.innerHTML = "🌙";
    }

});


// =======================
// 🌐 تغيير اللغة
// =======================

let langBtn = document.getElementById("langBtn");

let currentLang = localStorage.getItem("lang") || "ar";

changeLanguage(currentLang);

langBtn.addEventListener("click", () => {

    currentLang = currentLang === "ar" ? "en" : "ar";

    localStorage.setItem("lang", currentLang);

    changeLanguage(currentLang);

});

function changeLanguage(lang){

    if(lang === "en"){

        document.documentElement.lang = "en";
        document.documentElement.dir = "ltr";

        langBtn.innerHTML = "AR";

        // أمثلة
        document.querySelector(".title").textContent = "Dashboard";

    }else{

        document.documentElement.lang = "ar";
        document.documentElement.dir = "rtl";

        langBtn.innerHTML = "EN";

        // أمثلة
        document.querySelector(".title").textContent = "لوحة التحكم";
    }

}