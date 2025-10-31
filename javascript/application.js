// console.log("Hello from JavaScript!");

// const characters = [
//   "SpongeBob",
//   "Patrick",
//   "Mr. Krabs",
//   "Squidward"
// ];

// // characters.forEach((character) => {
// //   console.log(character)
// // })

// // // objects

// // const spongeBobInfo = {
// //   firstName: "SpongeBob",
// //   lastName: "SquarePants",
// //   age: 22,
// //   pets: [
// //     { name: "Gary the Snail" }
// //   ]
// // }

// // // console.log(spongeBobInfo.firstName)
// // // console.log(spongeBobInfo["firstName"])

// // // spongeBobInfo.firstName = "DoodleBob"
// // // spongeBobInfo["firstName"] = "DoodleBob"

// // // console.log(spongeBobInfo.firstName)

// // // spongeBobInfo.pets[0]["name"]

// iterators and the dom

const characters = [
  { name: "SpongeBob", instrument: "Nose" },
  { name: "Patrick", instrument: "Mayonnaise" },
  { name: "Mr. Krabs", instrument: "Guitar" },
  { name: "Squidward", instrument: "Clarinet" },
  { name: "Pearl", instrument: "Guitar" }
];

// method 1: creating a list

const containerElement = document.querySelector(".container");
const listContainer = document.createElement("ul");

characters.forEach((character) => {
  const listItem = document.createElement("li");
  
  listItem.innerText = `${character.name} (${character.instrument})`;
  listItem.dataset.instrument = character.instrument;
  
  console.log(listItem);
  listContainer.appendChild(listItem);
})

containerElement.appendChild(listContainer);

// method 2: creating a list

// containerElement.innerHTML = `<ul>${characters.map(c => `<li>${c}</li>`).join("")}</ul>`;

// modifying an existing list

const listItems = document.querySelectorAll("li");

// listItems.forEach(listItem => {
//   listItem.innerText = listItem.innerText.toUpperCase();
// })

// making list items clickable

const toggleSelection = (element) => {
  element.classList.toggle("selected")
}

const handleClick = (event) => {
  const listItem = event.currentTarget;
  toggleSelection(listItem);
}

listItems.forEach(listItem => {
  listItem.tabIndex = 0;

  listItem.addEventListener("click", handleClick);

  // listItem.onclick = handleClick; // (same!)

  listItem.addEventListener("keydown", (event) => {
    if(event.key === "Enter") {
      const listItem = event.currentTarget;
      toggleSelection(listItem);
    }
  });
})

/////////////////////////////////////////////////////////////////
//// FINAL EXAMPLE //////////////////////////////////////////////
/////////////////////////////////////////////////////////////////

// select the "Select All" checkbox
const selectAll = document.querySelector("#select-all-checkbox");

// select the checkbox elements
const checkboxes = document.querySelectorAll(".form-check-input")

// addEventListener to the "Select All" checkbox
console.log(selectAll);

selectAll.addEventListener("click", (event) => {
  checkboxes.forEach((checkboxElement) => {
    checkboxElement.checked = selectAll.checked;
  })
})

/**
 * Make sure that "Select All" is checked 
 * if and only if all of the checkboxes are checked.
 */
const updateSelectAllCheckbox = () => {
  // 1. iterate over all the checkboxes, look at their values
  let allChecked = true;
  checkboxes.forEach((checkbox) => {
    if(!checkbox.checked) {
      allChecked = false;
    }
  });
  
  // 2. if at least one of the checkboxes is unchecked,
  // make sure the "Select All" box is also unchecked
  selectAll.checked = allChecked;
}

checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", (event) => {
    updateSelectAllCheckbox();
  })
})