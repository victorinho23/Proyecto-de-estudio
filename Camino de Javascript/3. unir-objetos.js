const usuario = {
    nombre: "victor",
    edad: 23,
    familiares : ["madre", "padre"]
};

const direccion = {
   Ubicacion :  "manzan 3 casa 9 miraflores"
}

const datosPersonales = {...usuario, ... direccion}
console.log (datosPersonales)

// Modificar propiedades despues de unir los objetos
datosPersonales.nombre = "juan"
console.log (datosPersonales)
