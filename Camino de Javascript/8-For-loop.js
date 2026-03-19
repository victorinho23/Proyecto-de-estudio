const productos = [
    {ProductName: "Play 4", price: 1800000},
    {ProductName: "xbox", price: 2000000},
    {ProductName: "Balon", price: 180000},
    {ProductName: "piscina portable", price: 1800000},
];

// Para acceder a un elemnto especifico

productos.forEach(function(product){
    console.log(product.price)
})
productos.forEach((product)=>
    console.log(product.ProductName)
);

const array = productos.map(product => `el nombre del producto es: ${product.ProductName} y su precio es: ${product.price}`)
console.log (array)