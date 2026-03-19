const button = document.querySelector(".button");

button.addEventListener("click", ()=>{
    console.log ("haz hecho click");
    Notification.requestPermission().then(permission =>{
        if (permission === "granted"){
            new Notification ("Esta es una notificacion",{
                body: "aprendiendo Js en el sena"
            })

        }else {
            console.log("pailas");
        }
    });
})
