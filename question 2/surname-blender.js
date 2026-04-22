// Apply blending based on user selections
function blendSurname() {
  const surname = document.getElementById("surname").value;
  const outputDiv = document.getElementById("output");
  const font = document.getElementById("font").value;
  const color = document.getElementById("colorSelect").value;
  const fontSize = document.getElementById("fontSizeInput").value + "px";
  const letterSpacing = document.getElementById("letterSpacing").value + "px";

  // Clear previous output
  outputDiv.innerHTML = "";
  
  // If no surname entered, do nothing
  if (surname.trim() === "") return;
  
  // Determine positioning mode
  let positionMode = "sequential";
  if (document.getElementById("random").checked) positionMode = "random";
  if (document.getElementById("reverse").checked) positionMode = "reverse";
  
  const letters = surname.split("");
  
  letters.forEach((letter, index) => {
    const span = document.createElement("span");
    span.textContent = letter;
    span.style.fontFamily = font;
    span.style.color = color;
    span.style.fontSize = fontSize;
    span.style.letterSpacing = letterSpacing;
    span.style.position = "absolute";
    
    let x = 0, y = 0;
    
    if (positionMode === "sequential") {
      x = 15 + (index * 15);
      y = 15 + (index * 15);
    } else if (positionMode === "reverse") {
      x = 15 + ((letters.length - 1 - index) * 15);
      y = 15 + ((letters.length - 1 - index) * 15);
    } else if (positionMode === "random") {
      x = Math.random() * 300;
      y = Math.random() * 100;
    }
    
    span.style.left = x + "px";
    span.style.top = y + "px";
    outputDiv.appendChild(span);
  });
}

// Apply color and font size only (without repositioning)
function applyStyles() {
  const outputDiv = document.getElementById("output");
  const color = document.getElementById("colorSelect").value;
  const fontSize = document.getElementById("fontSizeInput").value + "px";
  const letterSpacing = document.getElementById("letterSpacing").value + "px";
  
  Array.from(outputDiv.children).forEach(span => {
    span.style.color = color;
    span.style.fontSize = fontSize;
    span.style.letterSpacing = letterSpacing;
  });
}

// Initialize event listeners
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("blendBtn").addEventListener("click", blendSurname);
  document.getElementById("applyStyleBtn").addEventListener("click", applyStyles);
});