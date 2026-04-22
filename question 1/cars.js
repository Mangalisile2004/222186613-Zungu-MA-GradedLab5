

// Predefined array of car makes
const carMakes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

// Predefined array of car details
const carDetails = [
  { name: "Beetle", type: "Classic", make: "VW", image: "images/beetleVW.jpg" },
  { name: "3 Series", type: "Sedan", make: "BMW", image: "images/BMW.jpg" },
  { name: "E-Class", type: "Luxury", make: "Benz", image: "images/BenzClassic.jpg" },
  { name: "R8", type: "Supercar", make: "Audi", image: "images/Audi.jpg" },
  { name: "Mustang", type: "Muscle", make: "Ford", image: "images/Mustang.jpg" },
  { name: "Corolla", type: "Sedan", make: "Toyota", image: "images/Toyota.jpg" },
  //two new cars i added
  { name: "Quattro", type: "Rally", make: "Audi", image: "images/Quattro.jpg" },
  { name: "Camry", type: "Family", make: "Toyota", image: "images/Camry.jpg" }
];


let currentCar = null;
let correctCount = 0;
let totalCount = 0;

// Populate dropdown with car makes
function populateMakeList() {
  const makeSelect = document.getElementById("make-list");
  carMakes.forEach(make => {
    const option = document.createElement("option");
    option.value = make;
    option.textContent = make;
    makeSelect.appendChild(option);
  });
}

// Get random car from carDetails
function getRandomCar() {
  const randomIndex = Math.floor(Math.random() * carDetails.length);
  return carDetails[randomIndex];
}

// Update car display on page
function updateCarDisplay(car) {
  document.getElementById("car-name").textContent = car.name;
  document.getElementById("car-type").textContent = car.type;
  const carImg = document.getElementById("car-img");
  carImg.src = car.image;
  carImg.classList.remove("hidden");
}

// Initialize game
function initGame() {
  populateMakeList();
  currentCar = getRandomCar();
  updateCarDisplay(currentCar);
  document.getElementById("guess-btn").disabled = false;
  document.getElementById("guess-btn").classList.remove("disabled");
  document.getElementById("correct").textContent = correctCount;
  document.getElementById("total").textContent = totalCount;
}

// Handle guess
function handleGuess() {
  const guessBtn = document.getElementById("guess-btn");
  guessBtn.disabled = true;
  guessBtn.classList.add("disabled");

  const selectedMake = document.getElementById("make-list").value;
  
  if (selectedMake === currentCar.make) {
    correctCount++;
  }
  totalCount++;
  
  document.getElementById("correct").textContent = correctCount;
  document.getElementById("total").textContent = totalCount;
  
  // Load new random car
  currentCar = getRandomCar();
  updateCarDisplay(currentCar);
  
  // Re-enable guess button
  guessBtn.disabled = false;
  guessBtn.classList.remove("disabled");
}

// Event listener after DOM loads
document.addEventListener("DOMContentLoaded", () => {
  initGame();
  document.getElementById("guess-btn").addEventListener("click", handleGuess);
});