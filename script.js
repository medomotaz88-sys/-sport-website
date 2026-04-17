







const buttons = document.querySelectorAll(".option");
const sections = document.querySelectorAll(".matches");

// تغيير الأقسام عند الضغط
buttons.forEach(btn => {

  btn.addEventListener("click", () => {

    // تغيير الزرار النشط
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // اخفاء كل الأقسام
    sections.forEach(sec => sec.classList.remove("active"));

    // اظهار القسم المختار
    const day = btn.getAttribute("data-day");
    const section = document.querySelector("." + day);

    if(section){
      section.classList.add("active");
    }

    // تحديث زر المزيد
    updateMoreLink(day);

  });

});


// أول ما الصفحة تفتح → يظهر اليوم تلقائي
window.addEventListener("load", () => {

  const defaultBtn = document.querySelector(".option[data-day='today']");
  const defaultSection = document.querySelector(".today");

  buttons.forEach(b => b.classList.remove("active"));
  sections.forEach(s => s.classList.remove("active"));

  if (defaultBtn) defaultBtn.classList.add("active");
  if (defaultSection) defaultSection.classList.add("active");

  updateMoreLink("today");

});


// تحديث زر عرض المزيد
function updateMoreLink(day) {

  const moreBtn = document.querySelector(".more-btn");

  if (moreBtn) {
    moreBtn.href = `more.html?day=${day}`;
  }

}


// ===============================
// ✅ PART (2) LEAGUE TABLE ONLY
// ===============================
const tabs = document.querySelectorAll(".tab");
const boxes = document.querySelectorAll(".table-box");

// إخفاء كل الجداول أول ما الصفحة تفتح
window.addEventListener("load", () => {
  boxes.forEach(b => b.classList.remove("active"));
  tabs.forEach(t => t.classList.remove("active"));
});

tabs.forEach(tab => {

  tab.addEventListener("click", () => {

    const id = tab.dataset.league;
    const box = document.getElementById(id);

    // لو نفس الدوري اتداس عليه → يقفل
    if (box.classList.contains("active")) {
      box.classList.remove("active");
      tab.classList.remove("active");
      return;
    }

    // قفل كل حاجة
    tabs.forEach(t => t.classList.remove("active"));
    boxes.forEach(b => b.classList.remove("active"));

    // فتح الجديد
    tab.classList.add("active");
    box.classList.add("active");

  });

});