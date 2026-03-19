const usuarioRol = String (prompt("Ingrese su rol"))

if (usuarioRol == "Futbolista"){
    console.log ("Hola, en que liga juegas?")
}else if (usuarioRol == "Tecnico"){
    console.log ("Hola pekerman")
}else if (usuarioRol == "Otro"){
    console.log ("Aficionado?")
}else {
    console.log ("No sea tan canson hermano")
}