document.getElementById("loadBtn").addEventListener("click", loadUser);
function loadUser() {
    document.getElementById("statusText").innerText = "Opening Connection...";
    let xhr = new XMLHttpRequest();
    let url = "https://randomuser.me/api/";
    xhr.open("GET", url, true);
    xhr.onreadystatechange = function () {
        console.log("ReadyState:", xhr.readyState, "Status:", xhr.status);
        if (xhr.readyState === 1) {
            document.getElementById("statusText").innerText = "Connection Established...";
        }
        if (xhr.readyState === 2) {
            document.getElementById("statusText").innerText = "Request Received by Server...";
        }
        if (xhr.readyState === 3) {
            document.getElementById("statusText").innerText = "Processing Request...";
        }

        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                document.getElementById("statusText").innerText = "Success! Status: 200 – OK";
                let data = JSON.parse(xhr.responseText);
                displayUser(data.results[0]);
            } else if (xhr.status === 404) {
                document.getElementById("statusText").innerText = "Error 404 – File Not Found!";
            } else if (xhr.status === 500) {
                document.getElementById("statusText").innerText = "Server Error 500!";
            } else {
                document.getElementById("statusText").innerText = "Unknown Error: " + xhr.status;
            }
        }
    };
    xhr.send();
}

function displayUser(user) {
    let info = `
        <p><b>Name:</b> ${user.name.first} ${user.name.last}</p>
        <p><b>Country:</b> ${user.location.country}</p>
        <p><b>Email:</b> ${user.email}</p>
    `;
    document.getElementById("userInfo").innerHTML = info;
    let canvas = document.getElementById("userCanvas");
    let ctx = canvas.getContext("2d");
    let img = new Image();
    img.src = user.picture.large;
    img.onload = function () {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
}
