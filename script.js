let formChanged = false;

/* Detect form changes */
document.addEventListener("input", function () {

  formChanged = true;

});

/* Registration Form */
function registerEvent(event) {

  event.preventDefault();

  let name =
    document.getElementById("name").value;

  let eventType =
    document.getElementById("eventType").value;

  let output =
    document.getElementById("confirmation");

  output.innerHTML =
    "Registration successful for " +
    name +
    " in " +
    eventType +
    ".";

  output.style.color = "green";

  sessionStorage.setItem(
    "lastRegisteredEvent",
    eventType
  );

  formChanged = false;

  console.log("Event registration submitted");

}

/* Phone Validation */
function validatePhone() {

  let phone =
    document.getElementById("phone").value;

  let phoneError =
    document.getElementById("phoneError");

  if (phone.length !== 10 || isNaN(phone)) {

    phoneError.innerHTML =
      "Please enter a valid 10-digit number";

    phoneError.style.color = "red";

  }

  else {

    phoneError.innerHTML =
      "Phone number verified";

    phoneError.style.color = "green";

  }

}

/* Event Fee Display */
function showFee() {

  let eventType =
    document.getElementById("eventType").value;

  let feeMessage = "";

  switch (eventType) {

    case "Music Festival":
      feeMessage = "Entry Fee : ₹100";
      break;

    case "Food Carnival":
      feeMessage = "Entry Fee : ₹50";
      break;

    case "Sports Meet":
      feeMessage = "Entry Fee : ₹80";
      break;

    default:
      feeMessage = "Free Registration";

  }

  document.getElementById("feeOutput")
    .innerHTML = feeMessage;

}

/* Button Click */
function buttonClickMessage() {

  console.log("Register button clicked");

}

/* Double Click Image Zoom */
function enlargeImage(img) {

  img.style.width = "340px";

  img.style.height = "230px";

  img.style.transition = "0.3s";

}

/* Character Counter */
function countCharacters() {

  let message =
    document.getElementById("message").value;

  let count = message.length;

  document.getElementById("charCount")
    .innerHTML = count;

}

/* Video Event */
function videoReady() {

  document.getElementById("videoMsg")
    .innerHTML = "Video loaded and ready to play";

}

/* Save User Preference */
function savePreference() {

  let selectedEvent =
    document.getElementById("eventType").value;

  localStorage.setItem(
    "preferredEvent",
    selectedEvent
  );

}

/* Load Saved Preference */
function loadPreference() {

  let savedEvent =
    localStorage.getItem("preferredEvent");

  if (savedEvent) {

    document.getElementById("eventType")
      .value = savedEvent;

    showFee();

  }

}

/* Clear Preferences */
function clearPreferences() {

  localStorage.clear();

  sessionStorage.clear();

  alert("Saved preferences removed");

}

/* Geolocation */
function findNearbyEvents() {

  let output =
    document.getElementById("locationOutput");

  if (!navigator.geolocation) {

    output.innerHTML =
      "Geolocation not supported";

    return;

  }

  navigator.geolocation.getCurrentPosition(

    function (position) {

      output.innerHTML =
        "Latitude : " +
        position.coords.latitude +
        "<br>Longitude : " +
        position.coords.longitude;

    },

    function (error) {

      if (error.code === error.PERMISSION_DENIED) {

        output.innerHTML =
          "Location permission denied";

      }

      else if (error.code === error.TIMEOUT) {

        output.innerHTML =
          "Location request timed out";

      }

      else {

        output.innerHTML =
          "Unable to retrieve location";

      }

    },

    {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0
    }

  );

}

/* Warn Before Leaving */
function warnUser() {

  if (formChanged) {

    return "You have unsaved changes.";

  }

}

/* Load Preferences on Page Open */
window.onload = function () {

  loadPreference();

  console.log("Portal loaded successfully");

};