// =============================
// Price Checker v3
// EP3.1
// =============================

const API_URL = "https://script.google.com/macros/s/AKfycbyAUY3cLzJCaHU5Ect7DuH0MUrCmQgyewTehvlu783RLEBJ-D9Hol2KcqvwXnNG4mtpNg/exec";

let products = [];
let currentProduct = null;

const search = document.getElementById("search");
const suggestions = document.getElementById("suggestions");
const content = document.getElementById("content");

// โหลดข้อมูลจาก Google Sheets
async function loadProducts() {

    try {

        const res = await fetch(API_URL);

        products = await res.json();

        console.log("โหลดข้อมูลสำเร็จ", products);

    } catch (err) {

        console.error(err);

        content.innerHTML = `
            <div class="empty">
                โหลดข้อมูลไม่สำเร็จ
            </div>
        `;

    }

}

// ค้นหา
function searchProducts(keyword) {

    keyword = keyword.toLowerCase().trim();

    if (keyword === "") {

        suggestions.style.display = "none";

        content.innerHTML = `
            <div class="welcome">
                <h2>ยินดีต้อนรับ</h2>
                <p>พิมพ์ SKU หรือชื่อสินค้าเพื่อค้นหา</p>
            </div>
        `;

        return;

    }

    const result = products.filter(item =>

        String(item.name).toLowerCase().includes(keyword) ||

        String(item.sku).toLowerCase().includes(keyword)

    );

    showSuggestions(result);

}

// แสดงรายการค้นหา
function showSuggestions(data){

    if(data.length===0){

        suggestions.style.display="none";

        content.innerHTML=`
            <div class="empty">
                ไม่พบสินค้า
            </div>
        `;

        return;

    }

    suggestions.style.display="block";

    suggestions.innerHTML="";

    data.slice(0,8).forEach(item=>{

        const div=document.createElement("div");

        div.className="item";

        div.innerHTML=`
            <strong>${item.name}</strong>
            <br>
            <small>SKU : ${item.sku}</small>
        `;

        div.onclick=()=>{

            suggestions.style.display="none";

            search.value=item.name;

            currentProduct=item;

            renderProduct(item);

        };

        suggestions.appendChild(div);

    });

}

search.addEventListener("input",function(){

    searchProducts(this.value);

});

// โหลดข้อมูลครั้งแรก
loadProducts();
