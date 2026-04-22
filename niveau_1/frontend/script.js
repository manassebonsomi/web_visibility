const elements = document.querySelectorAll(".track-content");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        const contentId = entry.target.dataset.id;

        const visibility = entry.intersectionRatio * 100;

        if(entry.isIntersecting){

            sendData(contentId, visibility);

        }

    });

}, {
    threshold: [0,0.25,0.5,0.75,1]
});


elements.forEach(el => observer.observe(el));


function sendData(id, visibility){

fetch("http://localhost:5000/track", {

    method: "POST",
    headers:{
        "Content-Type":"application/json"
    },

        body: JSON.stringify({
        content_id:id,
        visibility:visibility,
        timestamp:Date.now()
        })

    });

}