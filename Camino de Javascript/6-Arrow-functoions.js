const productos = [
    {ProductName: "Play 4", price: 1800000},
    {ProductName: "xbox", price: 2000000},
    {ProductName: "Balon", price: 180000},
    {ProductName: "piscina portable", price: 1800000},
];

const result = productos.some(function(product){
    return product.price === 800
});

console.log (result)

const resul2 = productos.some(product => product.price === 2000000)
console.log (resul2)

const resul3 = productos.reduce (function(total, product){
    return total + product.price 
}, 0)

const resul4  = productos.reduce ((total,product)=> total + product.price, 0) 
console.log (resul4)

const resul5 = productos.filter (function(product){
    return product.ProductName === "xbox"
})

const resul6 = productos.filter(product => product.ProductName === "Play 4")
console.log (resul6)
