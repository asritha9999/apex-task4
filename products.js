let products = [
{name:"Laptop",price:50000,rating:4},
{name:"Mobile",price:20000,rating:5},
{name:"Headphones",price:3000,rating:3},
{name:"Tablet",price:15000,rating:4}
];

function displayProducts(list=products){

let container=document.getElementById("productList");

container.innerHTML="";

list.forEach(p=>{

let div=document.createElement("div");

div.className="product";

div.innerHTML=`
<h3>${p.name}</h3>
<p>Price: ${p.price}</p>
<p>Rating: ${p.rating}</p>
`;

container.appendChild(div);

});
}

function sortByPrice(){

products.sort((a,b)=>a.price-b.price);

displayProducts();

}

function filterProducts(){

let filtered=products.filter(p=>p.price<25000);

displayProducts(filtered);

}

displayProducts();