"use strict";

const myH2 = document.getElementById("myH2"); //get elementID
const textarea = document.querySelector("#jsonInput"); //querySelector
const output = document.getElementById("output");
//console.log("Loaded:", myH2, textarea, output);
//locating this for
const errorEl = document.getElementById("error");
const jsonForm = document.getElementById("jsonForm");

jsonForm.addEventListener("submit", function (event) {
  event.preventDefault();

  //reset UI using textContent
  // clears any old error messages from the page created in the <p> with id: "error" from previous runs. If I previously submitted bad JSON, the error would still be showing even after a successful run unless it is cleared.
  errorEl.textContent = "";
  // clears whatever was previously rendered inside the output container. If I don't clear it, every submit would keep adding another list underneath the old one: "stacking"
  output.textContent = "";

  try {
    //JSON.parse() takes the text inside the textarea (a string) and converts it into a real JS value (array/object/string/number/etc.) Note: It can throw a runtime error if the input isn't valid JSON. Without try-catch, my code would crash and stop. Also, you can't loop over a JSON string the way you can loop over an array. You need it converted into an actual data structure first.
    const parsed = JSON.parse(textarea.value);
    //console.log("Parsed value:", parsed); //-> Added this here just for debugging, just in case.
    //If statement is checking whether parsed is an array and not a non-array JSON. ! means is NOT
    if (!Array.isArray(parsed)) {
      throw new Error('Expected a JSON array, like ["apple", "banana"]'); // this will print this error and take me straight to the catch block
    }
    //initialize a UL list in memory (not on page yet) -> creates a new <ul> element using JS
    // not visible until you append it into the DOM, meaning
    const ul = document.createElement("ul");

    //now I loop through every element in the the parsed array and create li items.
    // note: you don't know how many items the user will paste. It could be 3, 10, 100.
    parsed.forEach(function (item) {
      //creating another element in memory. this time a <li> so that each array item will have its own list item in the UI. Render Safely: create elements (no innerHTML)
      const li = document.createElement("li");
      //this below sets the text inside the <li> to the current item.
      // textContent is safe (prevents HTML injection).
      // String(item) guarantees it becomes text even if someone pastes numbers/booleans etc. so true becomes "true", 42 becomes "42" --> Safe Text Rendering
      li.textContent = String(item);
      //attaches my <li> into the <ul> that i created. builds the unordered list structure containing multiple li children.
      ul.appendChild(li);
    });

    // this puts the finished list into the page. this is the moment it becomes visible on the page. Before this line, the list exists only in memory. After this line, it's rendered in the browser.
    output.appendChild(ul);

    //the below runs if JSON.parse throws (invalid JSON) OR i throw my own error (not an array)
  } catch (error) {
    //displays an error to the user since users need a readable error instead of my app silently failing or crashing.
    errorEl.textContent = "Invalid JSON. Please fix and try again.";
  }
});
