const URL = 'https://api.restcountries.com/countries/v5/name'
const API_KEY = ' rc_live_22b8c045f31b4857849b36d6057eb8a0'

export const fetchCountries = (countrie) => {
    if(!countrie.trim()) return;
    return fetch(`${URL}?q=${countrie}`, { headers: { 'Authorization': `Bearer ${API_KEY}`} })
        .then(response => {
            return response.json()
        })
        .then(data => {
            return data.data.objects
        })
        .catch(error => console.log(error))
}