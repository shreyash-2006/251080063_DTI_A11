    function saveName() {
    let name = document.getElementById("username").value;
    localStorage.setItem("user", JSON.stringify(name));
    displayWelcome();
}

function displayWelcome() {
    let name = JSON.parse(localStorage.getItem("user"))
    if (name) {
        document.getElementById("welcomeMsg").innerText = "Welcome, " + name + "!";
    }
}

function sessionCounter() {
    let count = sessionStorage.getItem("visits");
    if (count === null) {
        count = 1;
    } else {
        count = parseInt(count) + 1;
    }
    sessionStorage.setItem("visits", count);
    document.getElementById("counter").innerText = count;
}

function setCookie(name, value, days) {
    let d = new Date();
    d.setTime(d.getTime() + (days*24*60*60*1000));
    let expires = "expires=" + d.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
    let cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
        let cookie = cookies[i].trim();
        let parts = cookie.split("=");

        if (parts[0] === name) {
            return parts[1];
        }
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

function handleCheckbox() {
    let checkbox = document.getElementById("rememberMe");
    if (checkbox.checked) {
        setCookie("remember", "yes", 7);
        let name = document.getElementById("username").value;
        if (name) {
            localStorage.setItem("user", JSON.stringify(name));
        }
    } else {
        deleteCookie("remember");
        localStorage.removeItem("user");
        document.getElementById("welcomeMsg").innerText = "";
    }
}

window.onload = function () {
    displayWelcome();
    sessionCounter();
    let remember = getCookie("remember");
    if (remember === "yes") {
        document.getElementById("rememberMe").checked = true;
    }
};
