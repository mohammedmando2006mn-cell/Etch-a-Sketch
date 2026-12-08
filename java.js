const container = document.querySelector(".container");
const resetBtn = document.querySelector("#reset");
const changeBtn = document.querySelector("#change");

let currentSize = 16;

function createGrid(size) {
  const fragment = document.createDocumentFragment();
  const cellPercentage = `${100 / size}%`;

  for (let i = 0; i < size ** 2; i++) {
    const div = document.createElement("div");
    div.className = "box";
    div.style.flex = `0 0 ${cellPercentage}`;
    div.style.height = cellPercentage;
    fragment.appendChild(div);
  }

  // Clears existing boxes and inserts the new fragment in one step
  container.replaceChildren(fragment);
}

function resetGrid() {
  currentSize = 16;
  createGrid(currentSize);
}


function changeGrid() {
  const input = prompt("Enter the new grid size (1-100):");
  if (input === null) return; // User clicked Cancel

  const newSize = Number(input);
  if (
    Number.isNaN(newSize) ||
    !Number.isInteger(newSize) ||
    newSize < 1 ||
    newSize > 100
  ) {
    return alert(
      "Invalid input! Please enter a whole number between 1 and 100.",
    );
  }

  currentSize = newSize;
  createGrid(currentSize);
}

// Initial 16x16 grid load
createGrid(currentSize);

resetBtn.addEventListener("click", resetGrid);
changeBtn.addEventListener("click", changeGrid);
container.addEventListener("mouseover", (e) => {
  if (e.target.classList.contains("box")) {
    e.target.style.backgroundColor = "black";
  }
});
