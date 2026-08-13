/* =================================
   CONFIGURACIÓN
================================= */

const spotifyURL =
  "https://open.spotify.com/playlist/5ajl0MpvoLvLBlN4Fa7a0a?si=MIF_I860SWGWE2u-CO04-A&utm_source=copy-link&pi=tAaibKz0Q4CeE&sci=spotify%3Acard-config%3A2kmgVb5vv6JXtpqVmNGrgv";

const mapsURL =
  "https://www.google.com/maps/place/La+Tanita!+Pastas/@-34.718197,-58.2609182,17z/data=!3m2!4b1!5s0x95a32e159adb0f05:0x9c26a0e2a60da644!4m6!3m5!1s0x95a32e1584e9eb31:0x79448fde04672b43!8m2!3d-34.7182014!4d-58.2583433!16s%2Fg%2F1hdz1_q5_?entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D";

const youtubeURL =
  "https://youtu.be/WznOYgm8KqY";


/* =================================
   NAVEGACIÓN
================================= */

function showScreen(id) {

  document
    .querySelectorAll(".screen")
    .forEach(screen => {
      screen.classList.remove("active");
    });

  const target = document.getElementById(id);

  if (!target) {
    console.error("No existe la sección:", id);
    return;
  }

  target.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


/* =================================
   SPOTIFY
================================= */

function openSpotify() {

  window.open(
    spotifyURL,
    "_blank",
    "noopener,noreferrer"
  );

}


/* =================================
   GOOGLE MAPS
================================= */

function openMaps() {

  window.open(
    mapsURL,
    "_blank",
    "noopener,noreferrer"
  );

}


/* =================================
   MENSAJES
================================= */

function showLove(text) {

  document
    .getElementById("popupMessage")
    .textContent = text;

  document
    .getElementById("messageOverlay")
    .classList.add("show");

}


function closeLove(event) {

  if (
    event &&
    event.target !==
    document.getElementById("messageOverlay")
  ) {
    return;
  }

  document
    .getElementById("messageOverlay")
    .classList.remove("show");

}


/* =================================
   PREGUNTAS
================================= */

const questions = [

  {
    text:
      "¿Querés salir conmigo para celebrar nuestros cuatro años?",

    yes:
      "Sí, obvio ❤️",

    no:
      "No :p"
  },

  {
    text:
      "¿Segura? 🥺",

    yes:
      "Mm meno vamos ❤️",

    no:
      "Sí, te rechazo"
  },

  {
    text:
      "¿Ni siquiera por la comidita?",

    yes:
      "Bueno, sí ñico",

    no:
      "No, gordito gato"
  },

  {
    text:
      "¿Y por las flores?",

    yes:
      "Ok, sí",

    no:
      "Tampoco"
  },

  {
    text:
      "¿Y si te digo que preparé algo especial?",

    yes:
      "Acepto ❤️",

    no:
      "No JEJE"
  }

];


let currentQuestion = 0;


function startQuestions() {

  currentQuestion = 0;

  updateQuestion();

  showScreen("questions");

}


function updateQuestion() {

  const question =
    questions[currentQuestion];

  document
    .getElementById("questionNumber")
    .textContent =
      "PREGUNTA " +
      (currentQuestion + 1);

  document
    .getElementById("questionText")
    .textContent =
      question.text;

  document
    .getElementById("yesButton")
    .textContent =
      question.yes;

  document
    .getElementById("noButton")
    .textContent =
      question.no;

}


function answerYes() {

  showScreen("memories");

}


function answerNo() {

  currentQuestion++;

  if (
    currentQuestion >=
    questions.length
  ) {

    showScreen("rejected");

    setTimeout(() => {

      window.location.href =
        youtubeURL;

    }, 1800);

    return;
  }

  updateQuestion();

}