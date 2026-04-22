async function loadStats(){

    const res = await fetch("http://localhost:5000/stats");
    const data = await res.json();

    document.getElementById("stats").innerHTML = `
        Total vues: ${data.total} <br>
        Visibilité moyenne: ${data.avg_visibility} %
    `;
}

async function loadData(){

    const res = await fetch("http://localhost:5000/results");
    const rows = await res.json();

    // console.log(rows);

    let html = "";

    rows.forEach(r => {

        const date = new Date(r.timestamp);
        const formattedDate = date.toLocaleString("fr-FR");
        // console.log(formattedDate)

        html += `
        <tr>
            <td>${r.id}</td>
            <td>${r.content_id}</td>
            <td>${r.visibility ? r.visibility.toFixed(2) : 0}%</td>
            <td>${formattedDate}</td>
        </tr>
        `;
    });

    document.getElementById("table").innerHTML = html;
}

loadStats();
loadData();