function updateTotal(input, price)
{
    let quantity = input.value;
    let totalCell = input.parentElement.nextElementSibling.nextElementSibling;
    totalCell.innerText = "\u20A6" + (quantity * price);
    updateGrandTotal()
}

function removeItem(button)
{
    let row = button.parentElement.parentElement;
    row.remove();
    updateGrandTotal()
}

function updateGrandTotal(){
    let totalcells = document.querySelectorAll(".total");
    let grandTotal = 0;

    totalcells.forEach(cell => {
        let amount = cell.innerText.replace("\u20A6" + "")
        grandTotal += Number(amount); 
    });

    document.getElementById("grandTotal").innerText = "\u20A6" + grandTotal;
    updateGrandTotal()
}

function addToCart(name, price){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
      productName: name;
      productprice: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));
}



function subscribe()
{
    const buttonElement = document.querySelector('.js-subscribe-button');

    if(buttonElement.innerText === 'subscribe')
    {
        buttonElement.innerHTML = 'subscribed';
        buttonElement.classList.add('is-subscribed');
    } else {
        buttonElement.innerHTML = 'subscribe';
        buttonElement.classList.remove('is-subsribed');
    }
}