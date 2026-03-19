const button = document.querySelector(".button")
button.addEventListener("click",async()=>{
    try{
        await navigator.mediaDevices.getUserMedia({video: true, audio: true});
        const permission = await Notification.requestPermission();
        console.log (`ESTADO DEL PERMISO ${permission}`);
        if (permission === "granted"){
            new Notification ("se comcedio el permiso",{
                body : "microfono y camara activados",

            })
        }else{
            console.log ("No pailas hermano, no hay permiso de nada")
        }
    }catch (error){
        console.log("error al pedir el permiso", error)
        alert ("pailas")
    }
});