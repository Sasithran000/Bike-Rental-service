
// Select Bike Function
function selectBike(name) {
    document.getElementById("bike").value = name;

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

// Booking Form Submission
document.getElementById("bookingForm").addEventListener("submit", function(e) {

    e.preventDefault();

    // Get Form Values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const bike = document.getElementById("bike").value;
    const date = document.getElementById("date").value;
    const days = document.getElementById("days").value;

    // Validate Days
    if (days <= 0) {
        alert("Please enter a valid number of rental days!");
        return;
    }

    // Booking Confirmation
    alert(
        "BOOKING SUCCESSFUL!\n\n" +
        "Customer Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Phone: " + phone + "\n" +
        "Selected Bike: " + bike + "\n" +
        "Start Date: " + date + "\n" +
        "Rental Days: " + days
    );

    // Reset Form
    document.getElementById("bookingForm").reset();

});

// Current Year
console.log("RideNow Bike Rental Website Loaded Successfully!");
