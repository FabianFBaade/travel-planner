
// import

import { getCountries } from "./api/countries.js";

// ...

const params = new URLSearchParams(window.location.search);

const when = params.get("when");
const region = params.get("continent");
const budget = params.get("budget");

console.log(when, region, budget);

// text replace 

const discoverH1 = document.querySelector(".discover-region");

discoverH1.textContent = `Discover ${region}`;