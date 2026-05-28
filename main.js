console.log("Welcome to the Community Portal");

alert("Community Portal Loaded Successfully");

let formChanged = false;

/* Event Class */
class Event {

  constructor(name, category, date, seats, image) {

    this.name = name;
    this.category = category;
    this.date = date;
    this.seats = seats;
    this.image = image;

  }

}

/* Prototype */
Event.prototype.checkAvailability = function () {

  return this.seats > 0;

};

/* Event Array */
let events = [

  new Event(
    "Music Festival",
    "Music",
    "2026-06-10",
    5,
    "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=600&q=80"
  ),

  new Event(
    "Food Carnival",
    "Food",
    "2026-06-12",
    2,
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80"
  ),

  new Event(
    "Sports Meet",
    "Sports",
    "2026-06-15",
    8,
    "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80"
  ),

  new Event(
    "Health Camp",
    "Health",
    "2026-06-18",
    0,
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80"
  )

];

/* Display Events */
function displayEvents(eventList = events) {

  const container =
    document.querySelector("#eventContainer");

  container.innerHTML = "";

  eventList.forEach((event, index) => {

    try {

      if (event.seats <= 0) {

        throw new Error("Event Full");

      }

      const card =
        document.createElement("div");

      card.classList.add("eventCard");

      card.innerHTML = `

        <img
          src="${event.image}"
          class="event-img">

        <h3>${event.name}</h3>

        <p>Category : ${event.category}</p>

        <p>Date : ${event.date}</p>

        <p>Seats Available : ${event.seats}</p>

        <button onclick="registerUser(${index})">

          Register

        </button>

      `;

      container.appendChild(card);

    }

    catch(error){

      console.log(
        event.name +
        " hidden : " +
        error.message
      );

    }

  });

}

/* Register User */
function registerUser(index){

  try{

    if(events[index].seats <= 0){

      throw new Error("No Seats Available");

    }

    events[index].seats--;

    alert(
      "Successfully registered for " +
      events[index].name
    );

    displayEvents();

  }

  catch(error){

    alert(error.message);

  }

}

/* Filter Events */
function filterEventsByCategory(category){

  const filtered =
    events.filter(event =>

      category === "all"
      ||

      event.category === category

    );

  displayEvents(filtered);

}

/* Search */
document
  .querySelector("#searchBox")
  .addEventListener("keydown", function(){

    const keyword =
      this.value.toLowerCase();

    const filtered =
      events.filter(event =>

        event.name
          .toLowerCase()
          .includes(keyword)

      );

    displayEvents(filtered);

  });

/* Category Change */
document
  .querySelector("#categoryFilter")
  .onchange = function(){

    filterEventsByCategory(this.value);

  };

/* Form Submit */
document
  .querySelector("#eventForm")
  .addEventListener("submit", function(event){

    event.preventDefault();

    const form =
      event.target;

    const name =
      form.elements["name"].value;

    const email =
      form.elements["email"].value;

    const selectedEvent =
      form.elements["eventType"].value;

    if(!name || !email){

      alert("Fill all fields");

      return;

    }

    document.querySelector(
      "#confirmation"
    ).innerHTML =

      "Sending Registration...";

    setTimeout(() => {

      fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {

          method:"POST",

          headers:{
            "Content-Type":"application/json"
          },

          body:JSON.stringify({

            name,
            email,
            selectedEvent

          })

        }
      )

      .then(response => response.json())

      .then(data => {

        console.log(data);

        document.querySelector(
          "#confirmation"
        ).innerHTML =

          "Registration Successful";

      })

      .catch(error => {

        console.log(error);

        document.querySelector(
          "#confirmation"
        ).innerHTML =

          "Registration Failed";

      });

    },1500);

  });

/* Character Counter */
function countCharacters(){

  let text =
    document.getElementById("message").value;

  document.getElementById("charCount")
    .innerHTML = text.length;

}

/* Phone Validation */
function validatePhone(){

  let phone =
    document.getElementById("phone").value;

  if(phone.length !== 10){

    document.getElementById(
      "phoneError"
    ).innerHTML =

      "Invalid Phone Number";

  }

  else{

    document.getElementById(
      "phoneError"
    ).innerHTML =

      "Valid Phone Number";

  }

}

/* Fee Display */
function showFee(){

  let event =
    document.getElementById("eventType").value;

  let fee = "";

  switch(event){

    case "Music Festival":
      fee = "Entry Fee : ₹100";
      break;

    case "Food Carnival":
      fee = "Entry Fee : ₹50";
      break;

    case "Sports Meet":
      fee = "Entry Fee : ₹80";
      break;

    default:
      fee = "Free";

  }

  document.getElementById(
    "feeOutput"
  ).innerHTML = fee;

}

/* Local Storage */
function savePreference(){

  let event =
    document.getElementById("eventType").value;

  localStorage.setItem(
    "preferredEvent",
    event
  );

}

function loadPreference(){

  let saved =
    localStorage.getItem("preferredEvent");

  if(saved){

    document.getElementById(
      "eventType"
    ).value = saved;

  }

}

/* Video */
function videoReady(){

  document.getElementById(
    "videoMsg"
  ).innerHTML =

    "Video Ready To Play";

}

/* Geolocation */
function findNearbyEvents(){

  navigator.geolocation.getCurrentPosition(

    position => {

      document.getElementById(
        "locationOutput"
      ).innerHTML =

        "Latitude : " +
        position.coords.latitude +

        "<br>Longitude : " +
        position.coords.longitude;

    }

  );

}

/* Clear Storage */
function clearPreferences(){

  localStorage.clear();

  sessionStorage.clear();

  alert("Preferences Cleared");

}

/* Warn Before Exit */
function warnUser(){

  if(formChanged){

    return "Unsaved changes may be lost";

  }

}

/* jQuery */
$("#eventContainer").hide().fadeIn(1500);

$("#registerBtn").click(function(){

  $(".eventCard")
    .fadeOut(300)
    .fadeIn(300);

});

/* Load */
window.onload = function(){

  displayEvents();

  loadPreference();

  console.log("Portal Loaded");

};