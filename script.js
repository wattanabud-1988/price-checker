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

    // ให้ SKU ที่ตรงทั้งหมดอยู่ก่อนผลค้นหาบางส่วนใน 8 รายการแรก
    const exact = result.findIndex(item => String(item.sku).toLowerCase() === keyword);
    if (exact > 0) {
        result.unshift(result.splice(exact, 1)[0]);
    }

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
// =============================
// EP3.2 แสดงรายละเอียดสินค้า
// =============================

function priceRow(name, color, terms, price) {
    return `
        <div class="row tier">
            <div class="label">
                <span class="badge ${color}">${name}</span>
                <span class="terms">${terms}</span>
            </div>
            <div class="value">${price === "" ? "-" : price ?? "-"}</div>
        </div>
    `;
}

function renderProduct(p) {

    content.innerHTML = `

    <div class="card">

        <div class="title">
            <h2>${p.name || '-'}</h2>
            <p>SKU : ${p.sku || '-'}</p>
        </div>

        <div class="group">

            <h3>ราคาทุน</h3>

            <div class="row">
                <div class="label">ทุน (บาท)</div>
                <div class="value text-orange">฿${p.cost_thb || '0'}</div>
            </div>

            <div class="row">
                <div class="label">ทุน (หยวน)</div>
                <div class="value text-red">¥${p.cost_cny || '0'}</div>
            </div>

        </div>

        <div class="group">

            <h3>ราคาขาย</h3>

            ${priceRow("Dropship", "orange", "10–29 ก้อน ลด 25%", p.dropship)}
            ${priceRow("Gold", "gold", "30–49 ก้อน ลด 30%", p.gold)}
            ${priceRow("Platinum", "purple", "50–99 ก้อน ลด 35%", p.platinum)}
            ${priceRow("Diamond", "blue", "100–199 ก้อน ลด 40%", p.diamond)}
            ${priceRow("Distro", "green", "200–299 ก้อน ลด 45%", p.distro)}

            <div class="row">
                <div class="label">
                    <span class="badge red">Retail</span>
                </div>
                <div class="value">${p.retail || '-'}</div>
            </div>

            ${priceRow("Pre-order", "preorder", "200+ ก้อน จ่าย 50% ลด 50%", p.preorder_50)}
            ${priceRow("Pre-order", "preorder", "200+ ก้อน จ่าย 100% ลด 55%", p.preorder_100)}

            <div class="row">
                <div class="label">
                    <span class="badge ecommerce">Shopee/Lazada/TikTok</span>
                </div>
                <div class="value">${p.ecommerce || '-'}</div>
            </div>

        </div>

        <div class="actions">

            <button class="copySku" onclick="copySKU()">
                📋 Copy SKU
            </button>

            <button class="copyRetail" onclick="copyRetail()">
                💰 Copy Retail
            </button>

        </div>

    </div>
    `;

}

// =============================
// Copy SKU
// =============================

function copySKU(){

    if(!currentProduct) return;

    navigator.clipboard.writeText(currentProduct.sku);

    alert("คัดลอก SKU แล้ว");

}

// =============================
// Copy Retail
// =============================

function copyRetail(){

    if(!currentProduct) return;

    navigator.clipboard.writeText(currentProduct.retail);

    alert("คัดลอกราคา Retail แล้ว");

}

// =============================
// Dark Mode
// =============================

const themeBtn = document.getElementById("themeBtn");

// โหลด Theme ที่เคยเลือก
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
} else {
    themeBtn.textContent = "🌙";
}

// สลับ Theme
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeBtn.textContent = "🌙";
    }

});
