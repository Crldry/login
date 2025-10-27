
function validateForm(event) {
    event.preventDefault(); // Prevent form submission
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!username || !password) {
        alert("Please fill in all fields!");
    } else {
        // Proceed with submission or other logic here
       
        window.location.href = 'FirstPage.html';
    }
}

function SignInForm(event) {
   

    event.preventDefault(); 
    window.location.href = 'FirstPage.html';
    
}
