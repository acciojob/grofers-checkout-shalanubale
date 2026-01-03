// Select all price elements
const priceElements = document.querySelectorAll(".prices");

let total = 0;

// Calculate total price
priceElements.forEach(price => {
  total += Number(price.textContent);
});

// Create a new table row
const totalRow = document.createElement("tr");

// Create a single cell for total
const totalCell = document.createElement("td");
totalCell.colSpan = 2; // adjust based on table columns
totalCell.textContent = `Total Price: ${total}`;

// Append cell to row
totalRow.appendChild(totalCell);

// Append row to table
document.querySelector("table").appendChild(totalRow);