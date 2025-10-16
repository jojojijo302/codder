// Hozircha JavaScript faqat alert ko'rsatadi:
const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Doktor haqida qo‘shimcha ma’lumot!");
  });
});
