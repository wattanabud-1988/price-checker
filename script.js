
const API_URL="https://script.google.com/macros/s/AKfycbyAUY3cLzJCaHU5Ect7DuH0MUrCmQgyewTehvlu783RLEBJ-D9Hol2KcqvwXnNG4mtpNg/exec";

let products=[];

function loadData(){

fetch(API_URL)

.then(r=>r.json())

.then(data=>{

products=data;

});

}

loadData();

setInterval(loadData,30000);

const search=document.getElementById("search");

search.addEventListener("input",function(){

let keyword=this.value.trim().toLowerCase();

if(keyword==""){

document.getElementById("result").innerHTML=

'<div class="empty">พิมพ์ชื่อสินค้า หรือ SKU เพื่อค้นหา</div>';

return;

}

let p=products.find(item=>

item.name.toLowerCase().includes(keyword)

||

item.sku.toLowerCase().includes(keyword)

);

if(!p){

document.getElementById("result").innerHTML=

'<div class="empty">ไม่พบสินค้า</div>';

return;

}

document.getElementById("result").innerHTML=`

<div class="card">

<div class="name">${p.name}</div>

<div class="sku">SKU : ${p.sku}</div>

<div class="row"><span>ทุน (บาท)</span><strong>${p.cost_thb}</strong></div>

<div class="row"><span>ทุน (หยวน)</span><strong>${p.cost_cny}</strong></div>

<div class="row"><span><span class="tag distro">Distro</span></span><strong>${p.distro}</strong></div>

<div class="row"><span><span class="tag diamond">Diamond</span></span><strong>${p.diamond}</strong></div>

<div class="row"><span><span class="tag platinum">Platinum</span></span><strong>${p.platinum}</strong></div>

<div class="row"><span><span class="tag gold">Gold</span></span><strong>${p.gold}</strong></div>

<div class="row"><span><span class="tag drop">Dropship</span></span><strong>${p.dropship}</strong></div>

<div class="row"><span><span class="tag retail">Retail</span></span><strong>${p.retail}</strong></div>

</div>

`;

});

document.getElementById("result").innerHTML=

'<div class="empty">พิมพ์ชื่อสินค้า หรือ SKU เพื่อค้นหา</div>';
