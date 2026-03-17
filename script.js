function sendSOS() {

    let nodes = document.querySelectorAll(".node")

    let i = 0

    let interval = setInterval(() => {

        nodes[i].classList.add("active")

        i++

        if (i === nodes.length) {
            clearInterval(interval)
        }

    }, 600)

    addLog("🚨 SOS propagated through mesh network")

}

function triggerAlert(type) {

    document.getElementById("alerts").innerText = type + " triggered!"

    addLog(type + " sent to nearby devices")

}

function addLog(message) {

    let log = document.getElementById("log")

    let item = document.createElement("li")

    let time = new Date().toLocaleTimeString()

    item.textContent = time + " - " + message

    log.prepend(item)

}
function findClinic() {

    navigator.geolocation.getCurrentPosition(function (position) {

        let lat = position.coords.latitude;
        let lon = position.coords.longitude;

        let url = "https://www.google.com/maps/search/clinics/@"
            + lat + "," + lon + ",15z";

        window.open(url, "_blank");

    });

}
function findHospital() {

    if (!navigator.geolocation) {
        alert("Geolocation is not supported");
        return;
    }

    navigator.geolocation.getCurrentPosition(function (position) {

        let lat = position.coords.latitude;
        let lon = position.coords.longitude;

        let url = "https://www.google.com/maps/search/hospitals/@"
            + lat + "," + lon + ",15z";

        window.open(url, "_blank");

    }, function () {

        alert("Unable to get location");

    });

}
async function login() {

    let user = document.getElementById("username").value
    let pass = document.getElementById("password").value

    let response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: user,
            password: pass
        })
    })

    let data = await response.json()
    // List of users
    const users = [
        { username: "admin", password: "1234" },
        { username: "vyshu", password: "1111" },
        { username: "janu", password: "2222" },
        { username: "vani", password: "3333" }
    ]

    app.post("/login", (req, res) => {

        const { username, password } = req.body

        let userFound = users.find(
            user => user.username === username && user.password === password
        )

        if (userFound) {
            res.json({ status: "success" })
        } else {
            res.json({ status: "fail" })
        }

    })

}
function logout() {
    window.location.href = "login.html";
}
function getLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(async function (position) {

            let lat = position.coords.latitude
            let lon = position.coords.longitude

            let response = await fetch(
                "https://nominatim.openstreetmap.org/reverse?format=json&lat="
                + lat + "&lon=" + lon
            )

            let data = await response.json()

            let city = data.address.city || data.address.town || data.address.village
            let country = data.address.country

            let locationText = city + ", " + country

            // SHOW LOCATION ON PAGE
            document.getElementById("location").innerText =
                "📍 Current Location: " + locationText

        })

    } else {

        alert("Geolocation not supported")

    }
}

function showPosition(position) {
    let latitude = position.coords.latitude;
    let longitude = position.coords.longitude;

    alert("Latitude: " + latitude + "\nLongitude: " + longitude);

    // Google Maps link
    let mapLink = "https://www.google.com/maps?q=" + latitude + "," + longitude;

    addLog("📍 Location shared: " + mapLink);
}

function showError(error) {
    switch (error.code) {
        case error.PERMISSION_DENIED:
            alert("User denied location access.");
            break;
        case error.POSITION_UNAVAILABLE:
            alert("Location unavailable.");
            break;
        case error.TIMEOUT:
            alert("Location request timeout.");
            break;
        default:
            alert("Unknown error occurred.");
    }
}