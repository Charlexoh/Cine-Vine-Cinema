document.getElementById("payBtn").addEventListener("click", function (e) {

    e.preventDefault();

    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let address = document.getElementById("address").value.trim();

    let cardName = document.getElementById("cardName").value.trim();
    let cardNumber = document.getElementById("cardNumber").value.trim();
    let expMonth = document.getElementById("expMonth").value;
    let expYear = document.getElementById("expYear").value.trim();
    let cvv = document.getElementById("cvv").value.trim();

    if (
        fname === "" ||
        lname === "" ||
        email === "" ||
        phone === "" ||
        address === "" ||
        cardName === "" ||
        cardNumber === "" ||
        expMonth === "" ||
        expYear === "" ||
        cvv === ""
    ) {
        alert("Please fill in all fields.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (!/^\d{11}$/.test(phone)) {
        alert("Phone number must contain exactly 11 digits.");
        return;
    }

    let cleanCard = cardNumber.replace(/\s/g, "");

    if (!/^\d{16}$/.test(cleanCard)) {
        alert("Card number must contain exactly 16 digits.");
        return;
    }

    if (!/^\d{3}$/.test(cvv)) {
        alert("CVV must contain exactly 3 digits.");
        return;
    }

    let bookingRef = "CF-" + Math.random().toString(36).substring(2, 10).toUpperCase();

    localStorage.setItem("bookingReference", bookingRef);
    localStorage.setItem("customerName", fname + " " + lname);
    localStorage.setItem("customerEmail", email);

    alert(
        "Payment Successful!\n\nBooking Reference: " +
        bookingRef
    );

    window.location.href = "payment-successful.html";

});