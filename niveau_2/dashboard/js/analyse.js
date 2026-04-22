async function loadDashboard(){

    // Récupération des éléments DOM
    const totalEl = document.getElementById("total");
    const avgEl = document.getElementById("avg");
    const durationEl = document.getElementById("duration");

    const viewsCanvas = document.getElementById("viewsChart");
    const durationCanvas = document.getElementById("durationChart");
    const deviceCanvas = document.getElementById("deviceChart");

    // Vérification DOM
    if(!totalEl || !avgEl || !durationEl){
        console.warn("Elements KPI introuvables");
        return;
    }

    totalEl.innerText = "...";
    avgEl.innerText = "...";
    durationEl.innerText = "...";

    try {
        const statsRes = await fetch("http://localhost:5000/stats");

        if(!statsRes.ok){
            throw new Error(`Erreur stats : ${statsRes.status}`);
        }

        const stats = await statsRes.json();

        // Sécurisation données
        const total = stats.total_views ?? 0;
        const avg = stats.avg_visibility ?? 0;
        const duration = stats.avg_duration ?? 0;

        totalEl.innerText = total;
        avgEl.innerText = avg + "%";
        durationEl.innerText = duration + "s";


        const analyticsRes = await fetch("http://localhost:5000/analytics");

        if(!analyticsRes.ok){
            throw new Error(`Erreur analytics : ${analyticsRes.status}`);
        }

        const analytics = await analyticsRes.json();

        // Validation structure
        const content = Array.isArray(analytics.content) ? analytics.content : [];
        const durations = Array.isArray(analytics.duration) ? analytics.duration : [];
        const devices = Array.isArray(analytics.devices) ? analytics.devices : [];

        if(viewsCanvas){
            new Chart(viewsCanvas, {
                type: "bar",
                data: {
                    labels: content.map(c => c.content_id ?? "N/A"),
                    datasets: [{
                        label: "Vues",
                        data: content.map(c => c.views ?? 0)
                    }]
                }
            });
        }

        if(durationCanvas){
            new Chart(durationCanvas, {
                type: "line",
                data: {
                    labels: durations.map(d => d.content_id ?? "N/A"),
                    datasets: [{
                        label: "Durée moyenne (s)",
                        data: durations.map(d => d.avg_duration ?? 0)
                    }]
                }
            });
        }

        if(deviceCanvas){
            new Chart(deviceCanvas, {
                type: "pie",
                data: {
                    labels: devices.map(d => d.device_info ?? "Unknown"),
                    datasets: [{
                        data: devices.map(d => d.total ?? 0)
                    }]
                }
            });
        }

    } catch (error) {
        console.error("Erreur dashboard :", error);
        totalEl.innerText = "Erreur";
        avgEl.innerText = "Erreur";
        durationEl.innerText = "Erreur";
    }
}


// Chargement initial
loadDashboard();