alert("Welcome to my first site");

function exchangeEgyPound(egp) {
  const rate = 30.9;
  return Math.round((egp / rate) * 10) / 10;
}

console.log(exchangeEgyPound(2000));
console.log(exchangeEgyPound(340));

function printNumbersWithEvenLabel() {
  for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
      console.log("I'm even");
    } else {
      console.log(i);
    }
  }
}

document
  .getElementById("btnTask3")
  .addEventListener("click", printNumbersWithEvenLabel);

function isLettersOnly(value) {
  return /^[A-Za-z\s]+$/.test(value.trim());
}

function isValidMobile(value) {
  return /^[0-9]{11}$/.test(value.trim());
}

function isValidBirthYear(value) {
  const year = Number(value);
  const currentYear = new Date().getFullYear();
  return Number.isInteger(year) && year > 1900 && year <= currentYear;
}

function isValidColor(value) {
  return ["red", "green", "blue"].includes(value.trim().toLowerCase());
}

function askUserInfo() {
  let firstName;
  do {
    firstName = prompt("Enter your first name:");
  } while (firstName === null || !isLettersOnly(firstName));

  let birthYear;
  do {
    birthYear = prompt("Enter your birth year (e.g. 2000):");
  } while (birthYear === null || !isValidBirthYear(birthYear));

  let mobile;
  do {
    mobile = prompt("Enter your mobile number (11 digits):");
  } while (mobile === null || !isValidMobile(mobile));

  let color;
  do {
    color = prompt("Choose a color (red, green or blue):");
  } while (color === null || !isValidColor(color));

  const currentYear = new Date().getFullYear(); 
  const age = currentYear - Number(birthYear);

  const output = document.getElementById("userInfoOutput");
  output.style.color = color.trim().toLowerCase();
  output.innerHTML = `
    <p><strong>welcome dear ${firstName}</strong></p>
    <p><strong>your age is ${age}</strong></p>
    <p><strong>your mobile is ${mobile}</strong></p>
  `;
}

document.getElementById("btnTask4").addEventListener("click", askUserInfo);

function equalFunc(a, b, c) {
  if (a === b && b === c) return 3;
  if (a === b || b === c || a === c) return 2;
  return 0;
}

console.log(equalFunc(3, 4, 3)); // 2
console.log(equalFunc(1, 1, 1)); // 3
console.log(equalFunc(3, 4, 1)); // 0

function sumUserValues() {
  let sum = 0;
  while (true) {
    const input = prompt("Enter a number (0 to stop):");
    if (input === null) break;

    const value = Number(input);
    if (isNaN(input) || input.trim() === "") {
      alert("Please enter a numeric value.");
      continue;
    }

    if (value === 0) break;

    sum += value;
    if (sum > 50) break;
  }
  alert(`Total sum of entered values: ${sum}`);
}

document.getElementById("btnTask6").addEventListener("click", sumUserValues);

function showMessageInHeadings() {
  const message = prompt("Enter a message:");
  if (message === null) return;

  const container = document.getElementById("headingsOutput");
  container.innerHTML = "";

  for (let level = 1; level <= 6; level++) {
    const heading = document.createElement(`h${level}`);
    heading.textContent = message;
    container.appendChild(heading);
  }
}

document
  .getElementById("btnTask7")
  .addEventListener("click", showMessageInHeadings);
