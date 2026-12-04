import { fetchCountries } from "./api/fetchCountries";
import debounce from "lodash.debounce";
import { error } from "@pnotify/core";
import "@pnotify/core/dist/PNotify.css";
import "@pnotify/core/dist/BrightTheme.css";

const searchInput = document.getElementById("searchInput");
const list = document.querySelector(".list");

const sreach = async (country) => {
  if (!country) return list.innerHTML = '';
  const countries = await fetchCountries(country);
  if (countries.length > 10) {
    list.innerHTML = ''
    error({
      text: "Too many matches found. Please enter a more specific query!",
      delay: 2500,
    });
    return;
  } else if (countries.length >= 2 && countries.length <= 10) {
    const markup = countries
      .map(
        (c) =>
          `
            <li>
                <h3> ${c.names.common}</h3>
            </li>
        `,
      )
      .join("");
    list.innerHTML = markup;
  } else {
    const markup = countries
      .map(
        (c) =>
          `
            <li>
                <h2> ${c.names.common}</h2>
                <div>
                    <p>Capital: ${c.capitals[0].name}</p>
                    <p>Population: ${c.population}</p>
                    <p>Languages: </p>
                <ul>
                    ${c.languages.map((language) => (
                            `
                                <li>${language.name}</li>
                            `
                        )).join("")
                    }
                </ul>
                </div>
                <img src="${c.flag.url_png}" alt="${c.flag.description}">
            </li>
        `,
      )
      .join("");
    list.innerHTML = markup;
  }
};
const debounceSearch = debounce(sreach, 500);
searchInput.addEventListener("input", (event) => {
  debounceSearch(event.target.value.trim());
});
