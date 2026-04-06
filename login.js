function login() {
    event.preventDefault();

    let name = document.getElementById('name').value;
    let password = document.getElementById('password').value;

    let user = JSON.parse(localStorage.getItem(name));

    if (!user) {
        alert("User not found!");
        return;
    }

    if (password !== user.password) {
        alert("Wrong password!");
        return;
    }

    localStorage.setItem('currentUserName', name);

    alert("Login successful!");
    window.location.href = "index.html";
}