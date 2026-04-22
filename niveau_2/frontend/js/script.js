// Sélectionne tous les éléments à tracker
const elements = document.querySelectorAll(".track-content");

// Objet qui va stocker les éléments actuellement visibles à l’écran
let visibleElements = {};

// Création de l'observer (API IntersectionObserver)
const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        // Récupère l'identifiant du contenu (data-id dans le HTML)
        const id = entry.target.dataset.id;

        if(entry.isIntersecting){

            // début visibilité
            visibleElements[id] = {
                start: Date.now(),
                visibility: entry.intersectionRatio * 100
            };

        } else {

            // sortie écran
            if(visibleElements[id]){

                const end = Date.now();
                const start = visibleElements[id].start;
                const duration = (end - start) / 1000;

                // Récupération des infos du device
                const info = getDeviceInfo();
                const deviceInfo = `${info.device} | ${info.os} | ${info.browser}`;

                // Envoi des données au backend
                sendData({
                    content_id: id,
                    visibility: visibleElements[id].visibility,
                    start_time: start,
                    end_time: end,
                    duration: duration,
                    device: deviceInfo,
                    screen_size: window.innerWidth + "x" + window.innerHeight,
                    user_agent: navigator.userAgent,
                    page_url: window.location.href,
                    page_path: window.location.pathname,
                    timestamp:Date.now()
                });

                // Supprime l'élément du suivi
                delete visibleElements[id];
            }
        }

    });

 // Déclenchement selon différents niveaux de visibilité
}, { threshold: [0.25, 0.5, 0.75, 1] });

elements.forEach(el => observer.observe(el));

/*
function getDevice(){
    return /Mobi|Android/i.test(navigator.userAgent) ? "Mobile" : "Desktop";
}
*/

// Fonction pour détecter les infos du device
function getDeviceInfo(){

    const ua = navigator.userAgent;

    let device = "Desktop";
    if(/Mobi|Android/i.test(ua)) device = "Mobile";

    let os = "Unknown";
    if(ua.includes("Windows")) os = "Windows";
    else if(ua.includes("Mac")) os = "MacOS";
    else if(ua.includes("Linux")) os = "Linux";
    else if(/Android/i.test(ua)) os = "Android";
    else if(/iPhone|iPad/i.test(ua)) os = "iOS";

    let browser = "Unknown";
    if(ua.includes("Chrome")) browser = "Chrome";
    else if(ua.includes("Firefox")) browser = "Firefox";
    else if(ua.includes("Safari")) browser = "Safari";
    else if(ua.includes("Edge")) browser = "Edge";

    return {
        device,
        os,
        browser
    };
}

// Fonction d'envoi des données au serveur (API Flask)
async function sendData(data){

    // Validation des données (pour éviter envoi inutile)
    if(!data || typeof data !== "object"){
        console.warn("Données invalides :", data);
        return;
    }

    try {
        // Envoi POST vers le backend
        const res = await fetch("http://localhost:5000/track", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        // Vérifie la réponse serveur
        if(!res.ok){
            throw new Error(`Erreur serveur : ${res.status}`);
        }
        // const result = await res.json();
        console.log("Données envoyées avec succès");

    } catch (error) {
        console.error("Erreur lors de l'envoi :", error);
    }
}