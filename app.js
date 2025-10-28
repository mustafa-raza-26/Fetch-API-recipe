let display = document.getElementById('container')
async function fetchData() {

    const API = await fetch('https://dummyjson.com/recipes')
    const data = await API.json()
    console.log(data.recipes);   

    for (let i = 0; i < data.recipes.length; i++) {
        let recipes = data.recipes[i];
        console.log(recipes);

        display.innerHTML += `
            <div class="box">
                <h4>Name: ${recipes.name}</h4>
                <p>Ingredient: ${recipes.ingredients} <br></p>
                <img src="${recipes.image}" alt="" width="50px" height="50px">
            </div>
        `
    }
}