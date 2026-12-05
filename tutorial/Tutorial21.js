function searchBook(event) {
event.preventDefault();
var query = document.getElementById("bookQuery").value;
var resultText = document.getElementById("searchResult");

if (query.trim() === "") {
alert("Please enter a book title or author name to search.");
} else {
resultText.innerHTML = "Searching catalog for: '" + query + "'... (3 books found!)";
}
}

function validateForm() {
var name = document.getElementById("fullName").value.trim();
var email = document.getElementById("email").value.trim();
var phone = document.getElementById("phone").value.trim();

if (name === "" || email === "" || phone === "") {
alert("Error: All fields must be filled out!");
return false;
}

if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
alert("Error: Please enter a valid email address (e.g., user@domain.com).");
return false;
}

if (isNaN(phone) || phone.length < 8) {
alert("Error: Contact number must contain at least 8 digits and numbers only.");
return false;
}

alert("Success! Thank you, " + name + ". Your library membership registration is complete.");
return true;
}
