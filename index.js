let result = document.getElementById("result");
let input = document.getElementById("country-inp");
let searchBtn = document.getElementById("search-btn");

searchBtn.addEventListener("click", () => {
  let countryName = input.value.trim();
  if (countryName === "") {
    result.innerHTML = `<p>Plz enter country name thank you ...</p>`;
    return;
  }
  let Url = `https://restcountries.com/v3.1/name/${countryName}?fullText=true`;

  console.log(Url);

  fetch(Url)
    .then((response) => response.json())
    .then((data) => {
      result.innerHTML = `<img src="${data[0].flags.svg}" alt="flag" width = "200px" >
        
        <p> NAME : ${data[0].name.common}</p>
        <p> Capital : ${data[0].capital}</p>
        <p> Region : ${data[0].region}</p>
        <p>Population : ${data[0].population}</p>
        `;
    })
    .catch((err) => {
      result.innerHTML = `<h1>Country not found</h1>`;
      console.log(err);
    });
});
