// Fonction pour charger les statistiques globales (KPI)
async function loadStats(){

    const statsEl = document.getElementById("stats");
    if(!statsEl){
        console.warn("Element #stats introuvable");
        return;
    }

    statsEl.innerHTML = "Chargement des statistiques...";

    try {

        // Appel API
        const res = await fetch("http://localhost:5000/stats");

        // Vérifie si la réponse HTTP est valide
        if(!res.ok){
            throw new Error(`Erreur serveur: ${res.status}`);
        }

        const data = await res.json();

        // Sécurité des données (pour éviter undefined ou null)
        const total = data.total_views ?? 0;
        const avgVisibility = data.avg_visibility ?? 0;
        const avgDuration = data.avg_duration ?? 0;

        // Injection HTML
        statsEl.innerHTML = `
            Total vues: ${total} <br>
            Visibilité moyenne: ${avgVisibility} % <br>
            Durée moyenne: ${avgDuration} sec
        `;

    } catch (error) {
        console.error("Erreur lors du chargement des stats :", error);
        statsEl.innerHTML = "Impossible de charger les statistiques";
    }
}

// Fonction pour charger les statistiques par contenu
async function loadData(){

    const table = document.getElementById("table");
    if(table) table.innerHTML = "Chargement...";

    try {
        const res = await fetch("http://localhost:5000/content-stats");
        const rows = await res.json();

        // Vérifie que c’est bien un tableau
        if(!Array.isArray(rows)){
            throw new Error("Format de données invalide");
        }

        if(rows.length === 0){
            table.innerHTML = "<tr><td colspan='9'>Aucune donnée disponible</td></tr>";
            return;
        }

        let html = "";

        rows.forEach(r => {
            html += `
            <tr>
                <td>${r.content_id}</td>
                <td>${r.views}</td>
                <td>${r.avg_visibility ? r.avg_visibility.toFixed(2) : 0}%</td>
                <td>${r.avg_duration ? r.avg_duration.toFixed(2) : 0}s</td>
            </tr>
            `;
        });

        if(table) table.innerHTML = html;

    } catch (error) {
        console.error(error);
        if(table) table.innerHTML = "Erreur de chargement";
    }
}

// Chargement initial au démarrage de la page
loadStats();
loadData();