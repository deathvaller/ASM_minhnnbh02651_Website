function signUp() {
    event.preventDefault();

    let name = document.getElementById('name').value;
    let password = document.getElementById('password').value;
    let confirm = document.getElementById('confirm').value;

    if (name === "" || password === "" || confirm === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
    }

    if (password !== confirm) {
        alert("Passwords do not match. Please try again.");
        return;
    }

    if (localStorage.getItem(name)) {
        alert("Username already exists. Please choose another one.");
        return;
    }

    let user = { username: name, password: password };
    localStorage.setItem(name, JSON.stringify(user));

    alert("Register success");
    window.location.href = "login.html";
}