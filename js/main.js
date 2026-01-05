 //Funktion zum Absichern der Inputfelder
function inputPruefen(value) {
    return value
        .replace(/[^a-zA-Z0-9äöüÄÖÜß\s\-_.:,]/g, "")
        .toLowerCase()
        .trim()
        .slice(0, 50);
}       


//Funktion zum Filtern
document.getElementById("filter").addEventListener("keyup", function () {
    const filter = inputPruefen(this.value);
    const rows = document.querySelectorAll("#etabelle tbody tr");

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(filter) ? "" : "none";
    });
});

//Sortieren der Tabelle
function sort(colIndex) {
    const table = document.getElementById("etabelle");
    const tbody = table.tBodies[0];
    const rows = Array.from(tbody.rows);
    const asc = table.dataset.sort !== "asc";

    rows.sort((a, b) => {
        const x = a.cells[colIndex].innerText;
        const y = b.cells[colIndex].innerText;
        return asc ? x.localeCompare(y) : y.localeCompare(x);
    });

    rows.forEach(row => tbody.appendChild(row));
    table.dataset.sort = asc ? "asc" : "desc";
}

//lokale Navigation
function updateOffcanvasDirection() {
    const html = document.documentElement;
    const offcanvas = document.getElementById("localNav");

    if (!offcanvas) return;

        if (html.getAttribute("dir") === "rtl") {
            offcanvas.classList.remove("offcanvas-start");
            offcanvas.classList.add("offcanvas-end");
        } else {
            offcanvas.classList.remove("offcanvas-end");
            offcanvas.classList.add("offcanvas-start");
        }
}

updateOffcanvasDirection();

//nötig, sodass die internen Verlinkungen funktionieren
document.querySelectorAll('#localNav a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        const targetId = link.getAttribute('href');
        const targetEl = document.querySelector(targetId);
        const offcanvasEl = document.getElementById('localNav');

        if (!targetEl || !offcanvasEl) return;

        offcanvasEl.addEventListener('hidden.bs.offcanvas', function handler() {
            offcanvasEl.removeEventListener('hidden.bs.offcanvas', handler);

            targetEl.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });

        bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl).hide();
    });
});