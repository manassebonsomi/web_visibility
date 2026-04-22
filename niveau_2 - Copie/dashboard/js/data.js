// Fonction pour charger les statistiques globales (KPI)
async function loadStats(){

    const statsEl = document.getElementById("stats");
    if(!statsEl){
        console.warn("Element #stats introuvable");
        return;
    }
    statsEl.innerHTML = "Chargement des statistiques...";

    try {

        // Appel API vers le backend Flask
        const res = await fetch("http://localhost:5000/stats");

        // Vérifie si la réponse HTTP est valide
        if(!res.ok){
            throw new Error(`Erreur serveur : ${res.status}`);
        }
        const data = await res.json();

        // Sécurisation des données (pour éviter undefined ou null)
        const total = data.total_views ?? 0;
        const avgVisibility = data.avg_visibility ?? 0;
        const avgDuration = data.avg_duration ?? 0;

        // Injection des données dans le HTML
        statsEl.innerHTML = `
            Total vues: ${total} <br>
            Visibilité moyenne: ${avgVisibility} % <br>
            Durée moyenne: ${avgDuration} sec
        `;

    } catch (error) {
        console.error("Erreur lors du chargement des stats :", error);
        statsEl.innerHTML = "Erreur de chargement des statistiques";
    }
}

// Fonction pour charger les données détaillées (tableau)
async function loadData(){

    const tableEl = document.getElementById("table");
    if(!tableEl){
        console.warn("Element #table introuvable");
        return;
    }
    tableEl.innerHTML = "<tr><td colspan='9'>Chargement des données...</td></tr>";

    try {
        // Appel API
        const res = await fetch("http://localhost:5000/results");
        // Vérifie si la réponse est valide
        if(!res.ok){
            throw new Error(`Erreur serveur : ${res.status}`);
        }
        const rows = await res.json();

        // Vérifie que c’est bien un tableau
        if(!Array.isArray(rows)){
            throw new Error("Format de données invalide");
        }

        if(rows.length === 0){
            tableEl.innerHTML = "<tr><td colspan='9'>Aucune donnée disponible</td></tr>";
            return;
        }

        let html = "";

        // Parcours des données
        rows.forEach(r => {

            // Sécurisation des valeurs
            const id = r.id ?? "-";
            const contentId = r.content_id ?? "-";
            const visibility = r.visibility ? r.visibility.toFixed(2) : 0;
            const duration = r.duration ? r.duration.toFixed(2) : 0;
            const device = r.device ?? "Unknown";
            const screen = r.screen_size ?? "-";
            const ua = r.user_agent ?? "-";
            const page = r.page_path ?? "-";

            // Conversion date sécurisée
            let formattedDate = "-";
            if(r.timestamp){
                const date = new Date(r.timestamp);
                if(!isNaN(date)){
                    formattedDate = date.toLocaleString("fr-FR");
                }
            }

            // Construction du HTML
            html += `
            <tr>
                <td>${id}</td>
                <td>${contentId}</td>
                <td>${visibility}%</td>
                <td>${formattedDate}</td>
                <td>${duration}s</td>
                <td>${device}</td>
                <td>${screen}</td>
                <td title="${ua}">${ua.substring(0, 30)}...</td>
                <td>${page}</td>
            </tr>
            `;
        });

        // Injection dans le DOM
        tableEl.innerHTML = html;

    } catch (error) {
        console.error("Erreur lors du chargement des données :", error);r
        tableEl.innerHTML = "<tr><td colspan='9'>Erreur de chargement</td></tr>";
    }
}

// Fonction pour charger les statistiques par page
async function loadPages(){

    const tableEl = document.getElementById("pageTable");

    if(!tableEl){
        console.warn("Element #pageTable introuvable");
        return;
    }
    tableEl.innerHTML = "<tr><td colspan='3'>Chargement...</td></tr>";

    try {

        // Appel API Backend
        const res = await fetch("http://localhost:5000/page-stats");

        // Vérifie la réponse HTTP
        if(!res.ok){
            throw new Error(`Erreur serveur : ${res.status}`);
        }
        // Conversion JSON
        const data = await res.json();

        // Vérifie que c’est un tableau
        if(!Array.isArray(data)){
            throw new Error("Format de données invalide");
        }

        if(data.length === 0){
            tableEl.innerHTML = "<tr><td colspan='3'>Aucune donnée disponible</td></tr>";
            return;
        }

        let html = "";

        // Parcours des données
        data.forEach(p => {

            // Sécurisation des valeurs
            const page = p.page_path ?? "-";
            const views = p.views ?? 0;
            const duration = p.avg_duration ? p.avg_duration.toFixed(2) : 0;

            // Construction HTML
            html += `
            <tr>
                <td>${page}</td>
                <td>${views}</td>
                <td>${duration}s</td>
            </tr>
            `;
        });

        // Injection dans le DOM
        tableEl.innerHTML = html;

    } catch (error) {
        console.error("Erreur lors du chargement des pages :", error);
        tableEl.innerHTML = "<tr><td colspan='3'>Erreur de chargement</td></tr>";
    }
}

// Chargement initial au démarrage de la page
loadStats();
loadData();
loadPages();