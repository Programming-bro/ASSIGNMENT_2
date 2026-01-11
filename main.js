const loadData = () => {
    fetch('https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita')
    .then((res) => res.json())
    .then((data) => {
        displayDrink(data);
    });
};

const displayDrink = (ddata) => {
    const data = ddata.drinks;
    document.getElementById("search-bar").innerHTML =
    `<input type="text" id="search" placeholder="Search here...">
    <button id="btn"> Search </button>`;
    document.getElementById("btn").addEventListener("click", () => {
        mew(data);
    });

    const drinkContainer = document.getElementById("drink-items");
    for(let i = 0; i < data.length; i++) {
        const div = document.createElement("div");
        div.classList.add("card");
        div.innerHTML = `<img class="card-img" src="${data[i].strDrinkThumb}">
        <p> <b> Name: ${data[i].strGlass} </b> </p>
        <p> Category: ${data[i].strCategory}</p>
        <p> Instructions: ${data[i].strInstructions.slice(0,12)}...</p>
        <div class="btn-group">
        <button class="btnn" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="details('${data[i].strGlass}','${data[i].strCategory}','${data[i].strAlcoholic}','${data[i].strInstructions}','${data[i].strDrinkThumb}')"> Details </button>
        <button class="btnn" onclick="addToCart('${data[i].strGlass}','${data[i].strDrinkThumb}')"> Add to cart </button>
        </div>`;
        drinkContainer.appendChild(div);
    } 
    
};
let cnt = 1;
const addToCart = (name,img) => {
    const tbl = document.getElementById("tab");
    const ro = document.createElement("tr");
    ro.innerHTML = `<th scope="row">${cnt}</th>
      <td><img class="cart-img" src="${img}"></td>
      <td><b>${name}</b></td>`; 
    document.getElementById("cnt").innerHTML = Math.min(cnt,7);
    if(cnt > 7) {
        alert("You have reached the max limit");
        return;
    }
    cnt++;
    tbl.appendChild(ro);
};
const details = (name,cat,alco,dtl,img) => {
            const par = document.getElementById("modal-body");
            par.innerHTML = '';
            const div = document.createElement("div");
            div.classList.add("card");
            div.innerHTML = `<img class="card-img" src="${img}">
            <p> <b> Details </b> </p>
            <p> Category: <b> ${cat} </b> </p>
            <p> Alcoholic: <b> ${alco} </b> </p>
            <p>${dtl.slice(0,150)}</p>
            <div class="btn-group">
            </div>`;
            document.getElementById("exampleModalLabel").innerText = name;
            par.appendChild(div);
}
const mew = (data) => {
    const val = document.getElementById("search").value;
    document.getElementById("search").value = "";
        const par = document.getElementById("drink-items");
        if(val == '') {
            return;
        }
        par.innerHTML = '';
        desValue = data.filter(item => item.strGlass.includes(val));
        if(desValue.length == 0 || val == '') {
            const msg = document.createElement("h3");
            msg.classList.add("msg");
            msg.innerText = "No Drink item found";
            par.appendChild(msg);
            return;
        };
        
        for(let i = 0; i < desValue.length; i++) {
            const div = document.createElement("div");
            div.classList.add("card");
            div.innerHTML = `<img class="card-img" src="${data[i].strDrinkThumb}">
            <p> <b> Name: ${data[i].strGlass} </b> </p>
            <p> Category: ${data[i].strCategory}</p>
            <p> Instructions: ${data[i].strInstructions.slice(0,12)}...</p>
            <div class="btn-group">
            <button class="btnn"> Details </button>
            <button class="btnn" onclick="addToCart('${data[i].strGlass}','${data[i].strDrinkThumb}')"> Add to cart </button>
            </div>`;
            par.appendChild(div);
        
        };
}

loadData();