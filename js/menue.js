//gloable Navigation
fetch("./html/menue.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("menue").innerHTML = data;
    });