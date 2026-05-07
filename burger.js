"use strict";

const getElement = selector => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {

    const orderDetails = getElement("#order_details");

    getElement("#add_order").addEventListener("click", () => {

        // BURGER
        let burgerType = "";
        let burgerSize = "";

        if (getElement("#burger_regular").checked) {
            burgerType = "Regular Burger";
        } else if (getElement("#burger_cheese").checked) {
            burgerType = "Cheese Burger";
        }

        if (getElement("#burger_single").checked) {
            burgerSize = "Single";
        } else if (getElement("#burger_double").checked) {
            burgerSize = "Double";
        }

        // TOPPINGS
        let toppings = [];

        if (getElement("#tomatoes").checked) toppings.push("Tomatoes");
        if (getElement("#lettuce").checked) toppings.push("Lettuce");
        if (getElement("#pickles").checked) toppings.push("Pickles");
        if (getElement("#onions").checked) toppings.push("Onions");
        if (getElement("#mustard").checked) toppings.push("Mustard");
        if (getElement("#ketchup").checked) toppings.push("Ketchup");

        // DRINK
        let drinkType = "";
        let drinkSize = "";

        if (getElement("#water").checked) {
            drinkType = "Water";
        } else if (getElement("#tea").checked) {
            drinkType = "Tea";
        } else if (getElement("#soda").checked) {
            drinkType = "Soda";
        }

        if (getElement("#drink_small").checked) {
            drinkSize = "Small";
        } else if (getElement("#drink_medium").checked) {
            drinkSize = "Medium";
        } else if (getElement("#drink_large").checked) {
            drinkSize = "Large";
        }

        // FRIES
        let fryType = "";
        let frySize = "";

        if (getElement("#fry_regular").checked) {
            fryType = "Regular Fries";
        } else if (getElement("#fry_curly").checked) {
            fryType = "Curly Fries";
        }

        if (getElement("#fry_small").checked) {
            frySize = "Small";
        } else if (getElement("#fry_medium").checked) {
            frySize = "Medium";
        } else if (getElement("#fry_large").checked) {
            frySize = "Large";
        }

        // BUILD ORDER HTML
        let orderHTML = `
            <h3>Burger</h3>
            <p>${burgerSize} ${burgerType}</p>

            <h4>Toppings</h4>
            <p>${toppings.length > 0 ? toppings.join(", ") : "No toppings selected"}</p>

            <h3>Drink</h3>
            <p>${drinkSize} ${drinkType}</p>

            <h3>Fries</h3>
            <p>${frySize} ${fryType}</p>
        `;

        orderDetails.innerHTML = orderHTML;

    });

    getElement("#clear_order").addEventListener("click", () => {

        // CLEAR ORDER DISPLAY
        orderDetails.innerHTML = "";

        // CLEAR RADIO BUTTONS
        document.querySelectorAll("input[type=radio]").forEach(radio => {
            radio.checked = false;
        });

        // CLEAR CHECKBOXES
        document.querySelectorAll("input[type=checkbox]").forEach(box => {
            box.checked = false;
        });

    });

});