// Initial pet stats
let hunger = 100;
let happiness = 100;
let energy = 100;

const hungerBar = document.getElementById("hunger");
const happinessBar = document.getElementById("happiness");
const energyBar = document.getElementById("energy");
const pet = document.getElementById("pet");

// Update UI function
function updateStats() {
  hungerBar.style.width = hunger + "%";
  happinessBar.style.width = happiness + "%";
  energyBar.style.width = energy + "%";

  // Change pet's mood
  if (hunger < 30 || happiness < 30 || energy < 30) {
    pet.textContent = "😢"; // sad
    pet.className = "pet sad";
  } else if (happiness > 70 && energy > 70) {
    pet.textContent = "😄"; // happy
    pet.className = "pet happy";
  } else {
    pet.textContent = "😊"; // neutral
    pet.className = "pet";
  }
}

// Actions
function feedPet() {
  hunger = Math.min(100, hunger + 20);
  updateStats();
}

function playPet() {
  happiness = Math.min(100, happiness + 20);
  energy = Math.max(0, energy - 10);
  updateStats();
}

function sleepPet() {
  energy = Math.min(100, energy + 30);
  hunger = Math.max(0, hunger - 10);
  updateStats();
}

// Stats decrease over time
setInterval(() => {
  hunger = Math.max(0, hunger - 2);
  happiness = Math.max(0, happiness - 1);
  energy = Math.max(0, energy - 1);
  updateStats();
}, 2000);

// Initialize
updateStats();
