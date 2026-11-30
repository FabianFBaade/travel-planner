
export async function getCountries() {
    const response = await fetch("https://countries.dev/countries");
    const data = await response.json();

    return data;
}

getCountries();