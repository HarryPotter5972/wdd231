import {places} from "../data/places.mjs";
console.log(places);
const showHere = document.querySelector("#allplaces");
function displayItems(places){
    places.forEach((place) => {
        //the card element
        const thecard = document.createElement("div");
        //photo element
        const thephoto = document.createElement("img");
        thephoto.src = `images/${place.photo_link}`;
        thephoto.alt = place.name;
        thephoto.setAttribute("loading", "lazy");
        thecard.appendChild(thephoto);
        //the title element
        const thetitle = document.createElement("h2");
        thetitle.innerText = place.name;
        thecard.appendChild(thetitle);
        //the description element
        const thedesc = document.createElement("p");
        thedesc.innerText = place.description;
        thedesc.classList.add("description");
        thecard.appendChild(thedesc);
        //the address element
        const theaddress = document.createElement("address");
        theaddress.innerText = place.address;
        thecard.appendChild(theaddress);
        //the cost element
        const thecost = document.createElement("p");
        thecost.innerText = place.cost;
        thecost.classList.add("cost");
        thecard.appendChild(thecost);

        showHere.appendChild(thecard);
    });
};
displayItems(places);