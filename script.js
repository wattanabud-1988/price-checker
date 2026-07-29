

fetch("https://script.google.com/macros/s/AKfycbyAUY3cLzJCaHU5Ect7DuH0MUrCmQgyewTehvlu783RLEBJ-D9Hol2KcqvwXnNG4mtpNg/exec")
  .then(res => res.json())
  .then(data => {
      console.log(data);
      show(data);
  });

function show(data){

    const result=document.getElementById("result");

    if(data.length==0){

        result.innerHTML="";

        return;

    }

    let p=data[0];

    result.innerHTML=`

    <div class="card">

        <div class="name">${p.name}</div>

        <div class="sku">SKU : ${p.sku}</div>

        <div class="row"><span>ทุน (บาท)</span><b>${p.cost_thb}</b></div>

        <div class="row"><span>ทุน (หยวน)</span><b>${p.cost_cny}</b></div>

        <div class="row"><span>Distro</span><b>${p.distro}</b></div>

        <div class="row"><span>Diamond</span><b>${p.diamond}</b></div>

        <div class="row"><span>Platinum</span><b>${p.platinum}</b></div>

        <div class="row"><span>Gold</span><b>${p.gold}</b></div>

        <div class="row"><span>Dropship</span><b>${p.dropship}</b></div>

        <div class="row"><span>Retail</span><b>${p.retail}</b></div>

    </div>

    `;

}

document.getElementById("table").innerHTML=html;

}

document.getElementById("search").addEventListener("input",function(){

    let keyword=this.value.trim().toLowerCase();

    if(keyword==""){

        document.getElementById("result").innerHTML="";

        return;

    }

    let result=products.filter(p=>

        p.name.toLowerCase().includes(keyword) ||

        p.sku.toLowerCase().includes(keyword)

    );

    show(result);

});

});
