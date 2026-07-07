// Delete Movie
function removeItem(button) {

    if (confirm("Remove this movie from booking?")) {

        button.closest("tr").remove();
        calculateTotal();

    }

}

// Calculate Total
function calculateTotal() {

    let grandTotal = 0;

    document.querySelectorAll(".bookbg tr").forEach(function(row){

        let qty = row.querySelector(".qty");
        let price = row.querySelector(".price");
        let total = row.querySelector(".total");

        if(qty && price && total){

            let moviePrice = Number(price.dataset.price);

            let quantity = Number(qty.value);

            let subTotal = moviePrice * quantity;

            total.innerHTML = "₦" + subTotal.toLocaleString();

            grandTotal += subTotal;

        }

    });

    document.getElementById("grandTotal").innerHTML =
    "₦" + grandTotal.toLocaleString();

}

// Quantity Change
document.querySelectorAll(".qty").forEach(function(input){

    input.addEventListener("input", calculateTotal);

});

// Promo Code
document.getElementById("promocode").addEventListener("keyup", function(){

    let code = this.value.toUpperCase();

    let discount = 0;

    let grandTotal = 0;

    document.querySelectorAll(".bookbg tr").forEach(function(row){

        let qty = row.querySelector(".qty");
        let price = row.querySelector(".price");

        if(qty && price){

            grandTotal +=
            Number(qty.value) *
            Number(price.dataset.price);

        }

    });

    if(code === "CINE20"){

        discount = grandTotal * 0.20;

        document.getElementById("discount").innerHTML =
        "20%";

    }

    else{

        document.getElementById("discount").innerHTML =
        "0%";

    }

    document.getElementById("grandTotal").innerHTML =
    "₦" + (grandTotal - discount).toLocaleString();

});

// Back Button
document.querySelector(".buy-ticket-btn").addEventListener("click", function(){

    window.location.href = "movies.html";

});

// Initial Calculation
calculateTotal();