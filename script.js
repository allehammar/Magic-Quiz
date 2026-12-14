//constant variables that uses document.querySelector to select 4 classes and 1 id in html.
const image = document.querySelector(".card");
const newButton = document.querySelector(".newButton");
const setSelection = document.querySelector("#setSelection");
const revealButton = document.querySelector(".revealButton");
const partlyHideCard = document.querySelector(".partlyHideCard");

//An empty changable variable that will eventually store the magic card's name.
let currentName = "";

//async function that will get a card by fetching it trough the api, which takes time so I use the await to later get the response.
async function getCard() {
  //changable variable that start with the url of Scryfall "built-in" random card generator.
  let url = "https://api.scryfall.com/cards/random";

  //constant variable that targets setSelection-option value in html and stores the value which starts as empty.
  const selectedSet = setSelection.value;

  //if the selectedSet an empty string "" (!== not equal to), the selectedSet id value is empty "" in html the url will not change and the code inside the if statement is not run.
  if (selectedSet !== "") {
    //Scryfall has set shortcodes, for example "fra" which is short for Reality Fracture. += operator adds the text to the end of the url,
    //? starts the url search and q= is the query that the url searches for,
    //encodeURIComponent makes the value inside of it into an url safe characters. set:${selectedSet}, `` template string, ${} the placeholder, set:fra, is the way Scryfall reads sets,
    //${selectedSet} will be the set the user chosen through <option value=""> by setSelection -> selectedSet = setSelection.value.
    url += `?q=${encodeURIComponent(`set:${selectedSet}`)}`;
  }

  try {
    //constant variable where await waits for the response and fetch requests the data from Scryfall using the url.
    const response = await fetch(url);

    //if the response is not ok, throw error in the console and the code moves to catch.
    if (!response.ok) {
      throw new Error("Could not fetch resource/card");
    }

    //constant variable where I receive json data from Scryfall and the response.json converts it to a javascript object.
    const magicCard = await response.json();

    //assigning the magicCard object along with image_uris.png (one of three Scryfall's image path) to image source in the class="card".
    image.src = magicCard.image_uris.png;

    //if the img cant be displayed show the text of the card.
    image.alt = magicCard.name;

    //store the name of the fetched card in the variable.
    currentName = magicCard.name;

    //when getting a new card remove the css class reveal.
    partlyHideCard.classList.remove("reveal");

    //catch the error without breaking the site.
  } catch (error) {
    //error is shown in the console.
    console.error(error);

    //alert pop-up in order to show the user that the card could not be fetched when the page is first loaded.
    alert("Could not fetch resource/card");
  }
}

//async function that will get the sets from the API.
async function dropDownMenuSet() {
  //constant variable where await waits for the response and fetch requests the data from Scryfall where I get the needed set code and name.
  const response = await fetch("https://api.scryfall.com/sets");

  //constant variable where I receive json data from Scryfall and the response.json converts it to a javascript object.
  const result = await response.json();

  //constant variable where the data from response.json as an array containing the set code and set name.
  const sets = result.data;

  //foreach loop that loop every item(set) in the array instead of writing many <options> in html.
  sets.forEach((set) => {
    //constant variable that create a different <option> for every set.
    const option = document.createElement("option");

    //the value is the set code (for example set.fra).
    option.value = set.code;

    //give the dropdown menu/option the set names.
    option.textContent = set.name;

    //appendChild adds the new html element in option and present the new options in the dropdown menu.
    setSelection.appendChild(option);
  });
}

//when clicking on the btn add the css class reveal
revealButton.addEventListener("click", () => {
  partlyHideCard.classList.add("reveal");
});

//adds a eventlistener when the user click on new card button and run the getCard function.
newButton.addEventListener("click", getCard);

//adds a eventlistener when the user changes the set/value in the dropdown menu and run the getCard function.
setSelection.addEventListener("change", getCard);

//run the getCard function when the page first loads.
getCard();

//run the dropDownMenuSet function when the page first loads which fetches all magic sets and fills the dropdown.
dropDownMenuSet();
