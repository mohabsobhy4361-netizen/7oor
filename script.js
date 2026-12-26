const messages = [
  "You are beautiful ❤️",
  "You are my favorite person 🥰",
  "I am lucky to have you ❤️",
  "You make my world better ✨",
  "أنتِ أجمل قصائدي✨",
  `لو كان ذِكركِ في يومي يُحصى من الحسنات
لسبقتُ العابدينَ إلى الفردوسِ من كثرةِ ذكراكِ ❤️`,
  `فما مرّ يومٌ إلا وكنتِ أوله وآخره،
ولا مرّت لحظةٌ إلا وكان قلبي يُناديكِّ ❤️`,
  `انها ليست من أجمل نساء الارض
بل إنها من أجمل حور السماء ❤️`,
];

let counter = 0;
const title = document.querySelector("#title");
const changeBtn = document.querySelector("#changeBtn");

changeBtn.addEventListener("click", function () {
  title.textContent = messages[counter];

  counter++;
  if (counter === messages.length) {
    counter = 0;
  }
});
