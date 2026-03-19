const productos = [
    {ProductName: "Play 4", price: 1800000},
    {ProductName: "xbox", price: 2000000},
    {ProductName: "Balon", price: 180000},
    {ProductName: "piscina portable", price: 1800000},
];

productos.forEach(function(producto){
    console.log(producto)
});

// Para un arreglo con objetos se usa some y para uno plano es decir normal se usa incluides.

const busqueda = productos.some(function(product){
    return product.ProductName === "xbox"
});
console.log (busqueda)

// Para sumar todos los precios de los productos

const result = productos.reduce(function(total,product){
    return total + product.price
}, 0);

console.log (result)

// Con funcion flecha

const resultado2 = productos.reduce((total,product)=> total + product.price, 0)
console.log (resultado2)

const resultado3 = productos.filter(product=> product.price >= 2000000)
console.log (resultado3)

const resultado4 = productos.filter(product=>product.ProductName === "Play 4");
console.log (resultado4)

// Todos excepto un tipo con fiuncion flecha

const resultado5 = productos.filter (product => product.ProductName != "Play 4")
console.log (resultado5)