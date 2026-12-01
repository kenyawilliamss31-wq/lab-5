const form = document.querySelector("#country-form"); 
const country = document.querySelector("#country");
const countryName = document.querySelector("#country-name");
const capital = document.querySelector("#capital");
const region = document.querySelector("#region");

const subregion = document.querySelector("#subregion");
const population = document.querySelector("#population");
const demonym = document.querySelector("#demonym");

form.addEventListener("submit", function(event) {
        event.preventDefault();

        const selectedCountry = country.value;
    
    const url = "https://countries.dev/alpha/" + selectedCountry;
    countryName.textContent = "Loading...";

       fetch(url)
        .then(response => response.json())
    
    // Insert both lines directly above the .then() below.
        .then(data => {
            console.log(data);
            countryName.textContent = data.name;

            capital.textContent = data.capital;
            region.textContent = data.region;
            subregion.textContent = data.subregion;
            population.textContent = data.population;
            demonym.textContent = data.demonym;
        })
        .catch(error => {
            console.error(error);
            countryName.textContent = "Unable to load country information.";
        });
});
