let products=[];

fetch("products.json")

.then(r=>r.json())

.then(data=>{

products=data;

show(data);

});

function show(data){

let html="";

data.forEach(p=>{

html+=`

<tr>

<td>${p.name}</td>

<td>${p.sku}</td>

<td>${p.cost_thb}</td>

<td>${p.cost_cny}</td>

<td>${p.distro}</td>

<td>${p.diamond}</td>

<td>${p.platinum}</td>

<td>${p.gold}</td>

<td>${p.dropship}</td>

<td>${p.retail}</td>

</tr>

`;

});

document.getElementById("table").innerHTML=html;

}

document.getElementById("search").addEventListener("keyup",e=>{

const text=e.target.value.toLowerCase();

show(products.filter(p=>

p.name.toLowerCase().includes(text)||

p.sku.toLowerCase().includes(text)

));

});