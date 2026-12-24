const homeBtn = document.getElementById("homeBtn");
const homePage = document.getElementById("home");

homeBtn.addEventListener("click", function () {
  homePage.classList.remove("hidden");
  matesPage.classList.add("hidden");
  roomsPage.classList.add("hidden");
  loginPage.classList.add("hidden");
});

const roomsBtn = document.getElementById("roomsBtn");
const roomsPage = document.getElementById("rooms");

roomsBtn.addEventListener("click", function () {
  roomsPage.classList.remove("hidden");
  matesPage.classList.add("hidden");
  homePage.classList.add("hidden");
  loginPage.classList.add("hidden");
});

const loginBtn = document.getElementById("loginBtn");
const loginPage = document.getElementById("login");

loginBtn.addEventListener("click", function () {
  loginPage.classList.remove("hidden");
  matesPage.classList.add("hidden");
  homePage.classList.add("hidden");
  roomsPage.classList.add("hidden");
});

const roomsList = document.getElementById("roomsList");

fetch("/rooms")
  .then(function (response) {
    return response.json();
  })
  .then(function (rooms) {
    rooms.forEach(function (room) {
      roomsList.innerHTML += "<p>" + room.city + " - " + room.price + " ₪</p>";
    });
  });

const matesBtn = document.getElementById("matesBtn");
const matesPage = document.getElementById("mates");
const matesList = document.getElementById("matesList");

matesBtn.addEventListener("click", function () {
  matesPage.classList.remove("hidden");
  homePage.classList.add("hidden");
  roomsPage.classList.add("hidden");
  loginPage.classList.add("hidden");
});

fetch("/roommates")
  .then(function (response) {
    return response.json();
  })
  .then(function (roommates) {
    roommates.forEach(function (mate) {
      matesList.innerHTML += "<p>" + mate.name + " - " + mate.match + "%</p>";
    });
  });
