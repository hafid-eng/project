
// =======================
// ⏱️ الوقت والتاريخ (تنسيق أفضل)
// =======================

function updateTime() {
    let time = new Date();
    document.getElementById('date').innerHTML = time.getDate() + '/';
    document.getElementById('month').innerHTML = (time.getMonth() + 1) + '/';
    document.getElementById('year').innerHTML = time.getFullYear();
    
    let h = time.getHours().toString().padStart(2, '0');
    let m = time.getMinutes().toString().padStart(2, '0');
    document.getElementById('hour').innerHTML = h;
    document.getElementById('minute').innerHTML = m + ':';
}
setInterval(updateTime, 1000);


// ============================================================
// 🔐 تسجيل الدخول والخروج
// ============================================================

function enableButtons() {
    document.querySelectorAll("button").forEach(btn => btn.disabled = false);

    document.querySelectorAll("a").forEach(a => {
        a.style.pointerEvents = "auto";
        a.style.opacity = "1";
    });

    document.getElementById("btn").style.display = "none";
    document.getElementById("btn2").disabled = true;
    document.getElementById("btn3").disabled = true;

    let username = localStorage.getItem("username");
    if (username) {
        document.getElementById("user").textContent = username;
    }
}

function disableButtons() {
    const buttons = document.querySelectorAll("button:not(#btn):not(#btn2):not(#btn3)");

    document.querySelectorAll("a").forEach(a => {
        a.style.pointerEvents = "none";
        a.style.opacity = "0.5";
    });

    buttons.forEach(btn => btn.disabled = true);
}

function login(){
    document.getElementById("login").style.display = "flex";
    document.getElementById("overlay").style.display = "block";
}

function logout(){
       
 
          document.getElementById("login").style.display = "none";
    document.getElementById("overlay").style.display = "none";
}

function entr(){
    let admin = document.getElementById('admin').value;
    let password = document.getElementById('password').value;

    if(admin !== '' && password == '12345'){
        localStorage.setItem("username", admin);
        localStorage.setItem("loggedIn", "true");

        document.getElementById("login").style.display = "none";
        document.getElementById("overlay").style.display = "none";

        enableButtons();
    } else {
        alert('كلمة المرور خاطئة');
    }
}

function logouting(){
    if(confirm('هل انت متاكد من الخروج ؟')){

        localStorage.removeItem("username");
        localStorage.removeItem("loggedIn");

        document.getElementById("user").textContent = 'المستخدم';
        disableButtons();

        document.getElementById("btn").style.display = "block";
        document.getElementById("btn2").disabled = false;
        document.getElementById("btn3").disabled = false;

        document.getElementById('admin').value = '';
        document.getElementById('password').value = '';
    }
}

// ============================================================
// 📦 المنتجات — البيانات والعرض
// ============================================================

let products = JSON.parse(localStorage.getItem("products")) || [];

function showProducts(list = products) {

    let container = document.getElementById("products");

    container.innerHTML = "";

    if (list.length === 0) {

        container.innerHTML = "<p>لا توجد منتجات</p>";

        return;

    }

    list.forEach((p) => {

        let card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `

            <img src="${p.img}" width="150">

            <div>${p.name}</div>

            <div>${p.price} دج</div>

            <div>${p.type}</div>

            <div>المخزون : <span>${p.stock}</span></div>

            <button class="delete-btn">حذف</button>

            <button class="update-btn">تحديث</button>

            <button class="propretying"> + </button>

        `;

        let deleteBtn = card.querySelector(".delete-btn");

        let updatebtn = card.querySelector(".update-btn");

        let addBtn = card.querySelector(".propretying");

        deleteBtn.addEventListener("click", () => {

            deleteProduct(p.id);

        });

        updatebtn.addEventListener("click", () => {

            updateBtn(p.id);

        });

        addBtn.addEventListener("click", () => {

            editProduct(p.id);

            addBtn.disabled = true;

        });

        container.appendChild(card);

    });

}

function showLatestProducts(list) {
    let productsList = list || JSON.parse(localStorage.getItem("products")) || [];
    let container = document.getElementById("latest-products");
    if (!container) return;

    container.innerHTML = "";

    let latest = list ? [...productsList] : [...productsList].reverse().slice(0, 5);
    if (latest.length === 0) {
        container.innerHTML = "<p>لا توجد منتجات</p>";
        return;
    }

    latest.forEach(p => {
        let card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${p.img}">
            <div>${p.name}</div>
            <div>${p.price} دج</div>
            <div>${p.type}</div>
            <div>المخزون : <span>${p.stock}</span></div>
            <button class="delete-btn">حذف</button>
            <button class="update-btn">تحديث</button>
            <button class="propretying" data-id="${p.id}"> +</button>
        `;

        let deleteBtn = card.querySelector(".delete-btn");
        let updateButton = card.querySelector(".update-btn");
        let addBtn = card.querySelector(".propretying");

        deleteBtn.addEventListener("click", () => {
            deleteProduct(p.id);
            showLatestProducts();
        });

        updateButton.addEventListener("click", () => {
            updateBtn(p.id);
        });

        addBtn.addEventListener("click", () => {
            editProduct(p.id);
            addBtn.disabled = true;
        });

        container.appendChild(card);
    });
}
showLatestCustomers();

function addProduct(){
    document.getElementById("overlay").style.display = "block";
    document.getElementById("form").style.display = "flex";
}

function closeForm(){
    document.getElementById("overlay").style.display = "none";
    document.getElementById("form").style.display = "none";
}
 
function allshow(){
    showProducts();
}


function addthisProduct(e){
    e.preventDefault();

    let name = document.getElementById('name').value;
    let price = document.getElementById('price').value;
    let img = document.getElementById('img').value || "https://via.placeholder.com/150";
    let type = document.getElementById('type').value;
    let stock = document.getElementById('stock').value;
if(name && price && type && stock){ 
    let newProduct = {
        id: Date.now(),
        
        name, price, type,stock, img ,    createdAt: new Date().toISOString() };

    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));

    showProducts();
    checkNotifications();
    updateDashboardStats();

    document.getElementById("form").reset();
    closeForm();
    }else{
        alert('لم يتم ادخال المعلومات الكاملة ')
    }

}

function deleteProduct(index){
    products.splice(products.findIndex(p => p.id === index), 1);
    localStorage.setItem("products", JSON.stringify(products));
    showProducts();
    checkNotifications();
    updateDashboardStats();
}

function deleteAll(){
    localStorage.removeItem("products");
    products = [];
    showProducts();
    updateDashboardStats();
}

function updateBtn(id){
    let product = products.find(p => p.id === id);
    let newPrice = prompt("أدخل السعر الجديد:", product.price);
    let newStock = prompt("أدخل المخزون الجديد:", product.stock);

     if(newStock){  
        product.stock = parseInt(newStock);
        localStorage.setItem("products", JSON.stringify(products));
        showProducts();
    }
    if(newPrice){
        product.price = parseInt(newPrice);
        localStorage.setItem("products", JSON.stringify(products));
        showProducts();
    }
    if(newPrice === ''){
        alert('لم يتم إدخال سعر جديد');
    return;
    }
}

async function getApiProducts() {
    try {
        products = JSON.parse(localStorage.getItem('products')) || [];

        let response = await fetch(
            "https://world.openfoodfacts.org/category/snacks.json"
        );

        if (!response.ok) {
            throw new Error('فشل في تحميل البيانات من API');
        }

        let data = await response.json();
        let apiProducts = (data.products || []).filter(p => p.product_name || p.generic_name).map((p, index) => {
            return {
                id: Date.now() + index,
                name: p.product_name || p.generic_name || "بدون اسم",
                price: Math.floor(Math.random() * 1000) + 100,
                img: p.image_url || p.image_small_url || "https://via.placeholder.com/150",
                type: Array.isArray(p.categories) ? p.categories.join(', ') : p.categories || "مواد غذائية",
                stock: Math.floor(Math.random() * 20) + 1
            };
        });

        if (apiProducts.length === 0) {
            alert('لم يتم العثور على منتجات من API');
            return;
        }

        products = [...products, ...apiProducts];
        localStorage.setItem('products', JSON.stringify(products));
        showProducts(products);
        updateDashboardStats();
        alert(`تم استيراد ${apiProducts.length} منتج من API`);
    } catch (error) {
        console.error(error);
        alert('حدث خطأ أثناء استيراد المنتجات من API. تأكد من اتصال الإنترنت.');
    }
}

// ============================================================
// 🛒 سلة المشتريات
// ============================================================

function editProduct(id,btn){
    let product = products.find(p => p.id === id);
    let container = document.querySelector(".product-cardcard");
    
    // 🔍 هل المنتج موجود؟
    let existing = container.querySelector(`[data-id="${id}"]`);

    if(existing){
        let qtyEl = existing.querySelector(".qty");
        let totalEl = existing.querySelector(".total");

        let qty = parseInt(qtyEl.textContent);
        qty++;

        qtyEl.textContent = qty;
        totalEl.textContent = qty * product.price;

        total();
        return;
    }

    // 🆕 كارت جديد
    let card = document.createElement("div");
    card.classList.add("cardcard");
    card.setAttribute("data-id", id);

    card.innerHTML = `
        <img src="${product.img}">
        <h5>${product.name}</h5>
        
        <div class="stck">
            <button class="plus">+</button>
            <span class="qty">1</span>
            <button class="minus">-</button>
        </div>

        <div>السعر: ${product.price} دج</div>
        <div class="stock">المخزون: ${product.stock} دج</div>
        <div>الإجمالي: <span class="total">${product.price}</span> دج</div>

        <button class="delete-btn" >حذف</button>
    `;
let stockEl = card.querySelector(".stock");
    let plus = card.querySelector(".plus");
    let minus = card.querySelector(".minus");
    let qtyEl = card.querySelector(".qty");
    let totalEl = card.querySelector(".total");
    let del = card.querySelector(".delete-btn");


del.addEventListener("click", () => {
    deleteP(del);
  

});
    // ➕
    plus.onclick = () => {
        let qty = parseInt(qtyEl.textContent);
        qty++;
            if(qty > product.stock){
            alert("الكمية المطلوبة تتجاوز المخزون المتوفر!");
                qty--;
        } else {
            product.stock--; // تحديث المخزون
            stockEl.textContent = "المخزون: " + product.stock ;
            localStorage.setItem("products", JSON.stringify(products)); // حفظ التحديثات
        }

                    
     



        qtyEl.textContent = qty;
        totalEl.textContent = qty * product.price;
        total();
    };

    // ➖
    minus.onclick = () => {
        let qty = parseInt(qtyEl.textContent);

        if(qty > 1){
            qty--;
            product.stock++; // تحديث المخزون
            stockEl.textContent = "المخزون: " + product.stock ;
            localStorage.setItem("products", JSON.stringify(products)); // حفظ التحديثات
            qtyEl.textContent = qty;
            totalEl.textContent = qty * product.price;
        }
        //  else {
        //     card.remove();
        // }

        total();
    };

  container.appendChild(card);

// 🔥 احفظ السلة
saveCart();

total();
    
}

function saveCart(){
    let container = document.querySelector(".product-cardcard");
    localStorage.setItem("cartDOM", container.innerHTML);
}

function restoreCartEvents(){
    let cards = document.querySelectorAll(".cardcard");

    cards.forEach(card => {
        let id = card.getAttribute("data-id");
        let product = products.find(p => p.id == id);

        let plus = card.querySelector(".plus");
        let minus = card.querySelector(".minus");
        let del = card.querySelector(".delete-btn");
        let qtyEl = card.querySelector(".qty");
        let totalEl = card.querySelector(".total");

        plus.onclick = () => {
            let qty = parseInt(qtyEl.textContent);
            qty++;
            qtyEl.textContent = qty;
            totalEl.textContent = qty * product.price;
            total();
            saveCart();
        };

        minus.onclick = () => {
            let qty = parseInt(qtyEl.textContent);
            if(qty > 1){
                qty--;
                qtyEl.textContent = qty;
                totalEl.textContent = qty * product.price;
            }
            total();
            saveCart();
        };

        del.onclick = () => {
            card.remove();
            total();
            saveCart();
        };
    });
}

function total(){
    let cards = document.querySelectorAll(".cardcard");
    let sum = 0;

    cards.forEach(card => {
        let value = parseInt(card.querySelector(".total").textContent);
        sum += value;
    });


    let totalAllEl = document.getElementById("totalall");
    totalAllEl.textContent = "المجموع : " + sum + " دج";
    localStorage.setItem("total", sum);
}

function deleteP(btn){
  let card = btn.closest(".cardcard");
  let id = card.getAttribute("data-id");
   card.remove();
      let addBtn = document.querySelector(`.propretying[data-id="${id}"]`);
    if(addBtn){
        addBtn.disabled = false;
    }
    total();
 

}

// ============================================================
// 🧾 الفواتير والمدفوعات
// ============================================================

  let invoices = JSON.parse(localStorage.getItem("invoices")) || [];
let cash = document.getElementById("cash");
let creditCardBtn = document.getElementById("credit-card-btn");

if (cash) {
    cash.addEventListener("click",handleCashClick);
    }
if(creditCardBtn){
        creditCardBtn.addEventListener("click",handleCreditClick);
    }

  function handleCashClick() {
    alert("تم اختيار الدفع الفوري (كاش) 💵");

//     let customerName = prompt("أدخل اسم الزبون:");
//     let thecustomer = customerName || "زبون مجهول";

    let cards = document.querySelectorAll(".cardcard");

    if(cards.length === 0){
        alert("السلة فارغة");
        return;
    }

    let items = [];
    let totalSum = 0;

    cards.forEach(card => {
        let name = card.querySelector("h5").textContent;

        let priceText = card.querySelector(".price")?.textContent 
                     || card.querySelector(".total").textContent;

        let price = parseInt(priceText.replace(/\D/g, ""));

        let qty = parseInt(card.querySelector(".qty").textContent);

        let total = qty * price;

        totalSum += total;


        items.push({
            name,
            price,
            qty,
            // customer: thecustomer,
            total
        });
    });

    let invoice = {
        id: Date.now(),
        items,
        total: totalSum,
        typeoperat: "cash",
        // customer: thecustomer,
        date: new Date().toLocaleString()
    };

//     // 🧾 تحديث الزبائن
//     let thecustomers = JSON.parse(localStorage.getItem("thecustomers")) || [];

//     let cust = thecustomers.find(c => c.name === thecustomer);

//     if(cust){
//         cust.total += totalSum;
//     } else {
//         thecustomers.push({invoice});
//     }

//     localStorage.setItem("thecustomers", JSON.stringify(thecustomers));

//     // 📦 حفظ الفاتورة
    
    invoices.push(invoice);
    localStorage.setItem("invoices", JSON.stringify(invoices));
console.log("فاتورة جديدة:", invoice);
confirm("تم إنشاء الفاتورة ✅");

    

    document.querySelector(".product-cardcard").innerHTML = "";
    document.getElementById("totalall").textContent = "المجموع : 0 دج";
  document.querySelectorAll(".propretying").forEach(btn => {
    btn.disabled = false;
});

    // total();
    updateDashboardStats();
    document.querySelector(".showcash").style.display = "flex";
document.querySelector(".showcash").innerHTML = `
   
        <div class="nav-fact" >
            <h1>المتجر</h1>
            <h3>فاتورتك</h3>
        </div>
       <hr style="width:90%">
        <div class="info-cust">الزبون </div>
        <h3>التاريخ : ${invoices[invoices.length - 1].date} </h3>
        <p>رقم الفاتورة : ${invoices[invoices.length -1].id}</p>
        <hr style="width:90%">
        <table style="    width:100%;border-collapse:separate;border-spacing:10px;">
            <thead>
                <tr>
                <th>الرقم</th>
                    <th>المنتج</th>
                    <th> سعر الوحدة</th>
                    <th>الكمية</th>
                    <th>الإجمالي</th>

                </tr>
            </thead>
             <hr style="width:90%">
            <tbody>
                <tr>
                    ${invoices[invoices.length - 1].items.map((item,index) => `
                        <tr>
                    <td>${index+1}</td>
                    <td>${item.name}</td>
                    <td>${item.price} دج</td>
                    <td>${item.qty}</td>
                    <td>${item.total} دج </td>
                    </tr>
                    `).join("")}
                    </tbody>
                    </table>
                    <div id='tfoot'  ><p> المجموع الكلي : </p> <p>${invoices[invoices.length - 1].total} دج </p> </div>
    `;

         
    
    
}

function handleCreditClick() {
    if(!selectedCustomer){
        alert("اختر زبون أولاً ❗");
        return;
    }
    
    alert("تم اختيار الدفع دين (على الزبون) 💵");
   

    console.log("العملية لهذا الزبون:", selectedCustomer);


//     let customerName = prompt("أدخل اسم الزبون:");
    let thecustomer = selectedCustomer ? selectedCustomer.name : "زبون مجهول";
    let totalcustomer = selectedCustomer ? parseInt(selectedCustomer.price) || 0 : 0;
  


    let cards = document.querySelectorAll(".cardcard");

    if(cards.length === 0){
        alert("السلة فارغة");
        return;
    }

    let items = [];
    let totalSum = 0;

    cards.forEach(card => {
        let name = card.querySelector("h5").textContent;

        let priceText = card.querySelector(".price")?.textContent 
                     || card.querySelector(".total").textContent;

        let price = parseInt(priceText.replace(/\D/g, ""));

        let qty = parseInt(card.querySelector(".qty").textContent);

        let total = qty * price;

        totalSum += total;


        items.push({
            name,
            price,
            qty,
            thecustomer,
            total
        });
    });
// });
// }

    let invoice = {
        id: Date.now(),
        items,
        total: totalSum,
        typeoperat: "credit",
        date: new Date().toLocaleString()
    };

    
    invoices.push(invoice);
    localStorage.setItem("invoices", JSON.stringify(invoices));
console.log("فاتورة جديدة:", invoice);
confirm("تم إنشاء الفاتورة ✅");

    

    document.querySelector(".product-cardcard").innerHTML = "";
    document.getElementById("totalall").textContent = "المجموع : 0 دج";
  document.querySelectorAll(".propretying").forEach(btn => {
    btn.disabled = false;


    // total();
});
localStorage.setItem("thecustomers", JSON.stringify(thecustomers)); 
updateDashboardStats();
document.querySelector(".showcash").style.display = "flex";
document.querySelector(".showcash").innerHTML += `
        <h2>فاتورتك</h2>
        <h2>دين ${selectedCustomer.name}</h2>
        <p>التاريخ: ${invoices[invoices.length - 1].date}</p>
        <ul>
            ${invoices[invoices.length - 1].items.map(item => `
                <li>
                    ${item.name} - ${item.price} دج x ${item.qty} = ${item.total} دج
                </li>
            `).join("")}
            <li><strong>المجموع: ${invoices[invoices.length - 1].total} دج</strong></li>
            <li><strong> االجديد المجموع: ${  (parseInt(invoices[invoices.length - 1].total) || 0) +
    (parseInt(selectedCustomer.price) || 0)} دج</strong></li>
        
        </ul>   
    `
        let customers = JSON.parse(localStorage.getItem("thecustomers")) || [];
    let cust = customers.find(c => c.id === selectedCustomer.id);

if(cust){
    cust.price = (parseInt(invoices[invoices.length - 1].total) || 0) +
    (parseInt(selectedCustomer.price) || 0); // إضافة الباقي
    let totalCreditEl = document.getElementById("totalcredit");
    if (totalCreditEl) {
        totalCreditEl.textContent = cust.price + " دج";
    }
}

localStorage.setItem("thecustomers", JSON.stringify(customers));            
    
    // إعادة عرض الزبائن بعد التحديث
    if (document.getElementById("latest-customers")) {
        showLatestCustomers();
    }
    if (document.getElementById("customersDebt")) {
        showCustomersDebt();
    }
    
}

let paymentAmount = 0;
let payBtn = document.getElementById("pay-btn");

if(payBtn){
  payBtn.addEventListener("click", () => {

    let input = prompt("أدخل المبلغ المدفوع:");

    if(!input) return;

  paymentAmount = parseInt(input);

if (isNaN(paymentAmount) || paymentAmount <= 0) {
    alert("أدخل مبلغ صحيح ❗");
    return;
}

    document.getElementById("paymentAmount").textContent = paymentAmount + " دج";
    alert('هل هناك ملاحظات؟');
    let remark = document.getElementById("remark");
remark.focus();
  });
}

let paycount = JSON.parse(localStorage.getItem("paycount")) || [];

function creditPay() {

    if (!paymentAmount || paymentAmount <= 0) {
        alert("أدخل مبلغ صحيح ❗");
        return;
    }

    // 💰 المجموع الكلي
    let total = parseInt(
        document.getElementById("totalall").textContent.replace(/\D/g, "")
    ) || 0;


    // 💳 الدين القديم
    let creditEl = document.getElementById("credit");

    let creditOld = creditEl
        ? parseInt(creditEl.textContent.replace(/\D/g, "")) || 0
        : 0;

    // 🧮 الباقي
    let restAmount = total - paymentAmount;

    // 📊 تحديث العرض
    let restAmountEl = document.getElementById("restAmount");

    if (restAmountEl) {
        restAmountEl.textContent = restAmount + " دج";
    }

    let totalCredit = creditOld + restAmount;
   



    let totalCreditEl = document.getElementById("totalcredit");

    if (totalCreditEl) {
        totalCreditEl.textContent = totalCredit + " دج";
    }

    // 📝 الملاحظات
    let remark = document.getElementById("remark").value;

    // 👥 الزبائن
    let customers = JSON.parse(localStorage.getItem("thecustomers")) || [];

    let cust = customers.find(c => c.id === selectedCustomer.id);

    if (cust) {

        cust.price = totalCredit;

        if (remark) {
            cust.remark = remark;
        }

        // ✅ تسجيل العملية مرة واحدة فقط
        paycount.push({
            id: cust.id,
            name: cust.name,
            remark: cust.remark || "",
            amount: paymentAmount,
            rest: restAmount,
            totalCredit: totalCredit,
            date: new Date().toLocaleString()
        });
    }

    // 💾 حفظ البيانات
    localStorage.setItem("paycount", JSON.stringify(paycount));
    localStorage.setItem("thecustomers", JSON.stringify(customers));

    console.log("العملية لهذا الزبون:", customers);

    // 🔄 تحديث الواجهات
    if (document.getElementById("latest-customers")) {
        showLatestCustomers();
    }

    if (document.getElementById("customersDebt")) {
        showCustomersDebt();
    }

    // 🪪 إنشاء بطاقة
    let lastPay = paycount[paycount.length - 1];

    let card = document.createElement("div");

    card.innerHTML = `
        <h1>${lastPay.name}</h1>
        <p>المدفوع: ${lastPay.amount} دج</p>
        <p>الباقي: ${lastPay.rest} دج</p>
        <p>${lastPay.date}</p>
    `;

    document.body.appendChild(card);

}

// ============================================================
// 👥 الزبائن والديون
// ============================================================

function showCustomersDebt(list = thecustomers) {
    let container = document.getElementById("customersDebt");
    if (!container) return;

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>لا توجد ديون</p>";
        return;
    }

    list.forEach((c) => {

       

        let card = document.createElement("div");
        card.classList.add("debt");

        card.innerHTML = `
         <h5>${c.name}</h5>
          
               
               
                    <h4>الدين : ${c.price} دج</h4>
            
 
          
            <div class="button">
                  <button onclick="details(${c.id})">تفاصيل</button>

            </div>
            
            
            
        `;

        container.appendChild(card);
    });
}

function showCustomersDebtQuantity(list = thecustomers) {

    let container = document.getElementById("customersDebt");

    if (!container) return;

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>لا توجد ديون</p>";
        return;
    }

    // ترتيب الزبائن حسب الدين من الأكبر للأصغر
    let sortedCustomers = [...list].sort((a, b) => b.price - a.price);

    console.log(sortedCustomers);

    sortedCustomers.forEach((c, index) => {

        let card = document.createElement("div");
        card.classList.add("debt");

        card.innerHTML = `
            <h3>#${index + 1}</h3>

            <h5>${c.name}</h5>

            <h4>الدين : ${c.price} دج</h4>

            <div class="button">
                <button onclick="details(${c.id})">
                    تفاصيل
                </button>
            </div>
        `;

        container.appendChild(card);
    });
}

function showCustomersDebtolder(list = invoices) {

    let container = document.getElementById("customersDebt");

    if (!container) return;

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>لا توجد ديون</p>";
        return;
    }

    // ترتيب من الأقدم إلى الأحدث
    let sortedCustomers = [...list].sort((a, b) => {

        let dateA = convertDate(a.date);
        let dateB = convertDate(b.date);

        return dateA - dateB;
    });

    sortedCustomers.forEach((c, index) => {
        if(c.typeoperat == 'credit'){

        let card = document.createElement("div");
        card.classList.add("debt");
    
    card.innerHTML = `
            <h3>#${index + 1}</h3>

            <h5>${c.items[0].thecustomer}</h5>

            <h4>الدين : ${c.total} دج</h4>

            <p>${c.date}</p>

            <div class="button">
                <button onclick="details(${c.id})">
                    تفاصيل
                </button>
            </div>
        `;
        
        container.appendChild(card);
    }
    });
}

function showLatestCustomers(list) {
    let customersList = list || JSON.parse(localStorage.getItem("thecustomers")) || [];
    let container = document.getElementById("latest-customers");
    if (!container) return;

    container.innerHTML = "";

    let latest = list ? [...customersList] : [...customersList].reverse().slice(0, 5);
    if (latest.length === 0) {
        container.innerHTML = "<p>لا يوجد زبائن</p>";
        return;
    }

    latest.forEach(c => {
        let card = document.createElement("div");
        card.classList.add("customer");

        card.innerHTML = `
            <div class="info-customer">
                <div class="name-timecustomer">
                    <p>${c.name}</p>
                    <span>الدين : ${c.price} دج</span>
                </div>
            </div>
            <div class="button">
                <button onclick="details(${c.id})">تفاصيل</button>
                <button onclick="deleteCustomer(${c.id})">حذف</button>
            </div>
        `;

        container.appendChild(card);
    });
}

function totalDebt() {

    let total = thecustomers.reduce((sum, customer) => {

            return sum + Number(customer.price);

    }, 0);

    console.log(total);
    let totalCreditEl = document.querySelector('.totalcredit');
    if (totalCreditEl) {
        totalCreditEl.innerHTML += total + ' دج';
    }
}

    function selectCustomer(){
        let thecustomers = JSON.parse(localStorage.getItem("thecustomers")) || [];
        let selectall = document.getElementById("customerSelect");
        if (!selectall) return;

        selectall.innerHTML = `<option value=''> ${
            thecustomers.length > 0 ? "اختر زبون" : "لا يوجد زبائن مسجلين"
        }</option>`;
        thecustomers.forEach(c => {
            let option = document.createElement("option");
            option.value = c.name;
            option.textContent = c.name;
            selectall.appendChild(option);
        });
    }

let selectedCustomer = null;

function getSelectedCustomer() {
    let thecustomers = JSON.parse(localStorage.getItem("thecustomers")) || [];
    let select = document.getElementById("customerSelect");

    let selectedName = select.value;

    selectedCustomer = thecustomers.find(c => c.name === selectedName);
    if (selectedCustomer) {
        let creditEl = document.getElementById('credit');
        if (creditEl) {
            creditEl.textContent = selectedCustomer.price + " دج";
        }
    }

    console.log("الزبون المختار:", selectedCustomer);
}

let select = document.getElementById("customerSelect");
if (select) {
    select.addEventListener("change", function() {
        getSelectedCustomer();
    });
}

function convertDate(dateString) {

    let [datePart, timePart] = dateString.split(" ");

    let [day, month, year] = datePart.split("/");

    return new Date(`${year}-${month}-${day}T${timePart}`);
}

// ============================================================
// 🖨️ الطباعة وتحميل PDF
// ============================================================




function printPage() {
    let element = document.querySelector(".showcash");

    if (!element || element.innerHTML.trim() === "") {
        alert("لا توجد فاتورة للطباعة");
        return;
    }

    let printWindow = window.open("", "", "width=900,height=650");

    printWindow.document.write(`
        <html>
        <head>
            <title>طباعة الفاتورة</title>
            <style>
                body { font-family: Arial; padding: 20px; }
            </style>
        </head>
        <body>
            ${element.innerHTML}
        </body>
        </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
}
function downloadPDF() {
    let element = document.querySelector(".showcash");

    if (!element || element.innerHTML.trim() === "") {
        alert("لا توجد فاتورة للطباعة");
        return;
    }

    element.style.display = "block"; // مهم لو كانت مخفية

    html2canvas(element, {
        scale: 2, // جودة عالية
        useCORS: true
    }).then(canvas => {

        let imgData = canvas.toDataURL("image/png");

        const { jsPDF } = window.jspdf;
        let pdf = new jsPDF("p", "mm", "a4");

        let pageWidth = 210;
        let pageHeight = (canvas.height * pageWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pageWidth, pageHeight);
        pdf.save("invoice.pdf");
    });
}

// ============================================================
// 📊 لوحة التحكم — الإحصائيات
// ============================================================

function formatCurrency(value) {
    let number = Number(value || 0).toLocaleString('en-US');
    return number + ' دج';
}

function getTodaySalesAmount() {
    let today = new Date();

    return invoices.reduce((sum, invoice) => {
        if (!invoice || typeof invoice.total === 'undefined') return sum;
        let invoiceDate = new Date(invoice.date);
        if (isNaN(invoiceDate)) return sum;
        let sameDay = invoiceDate.getFullYear() === today.getFullYear() &&
            invoiceDate.getMonth() === today.getMonth() &&
            invoiceDate.getDate() === today.getDate();
        return sameDay ? sum + Number(invoice.total || 0) : sum;
    }, 0);
}

function getTotalDebtAmount() {
    let customers = JSON.parse(localStorage.getItem('thecustomers')) || [];
    return customers.reduce((sum, customer) => sum + Number(customer.price || 0), 0);
}

function updateDashboardStats() {
    let salesEl = document.getElementById('sales-today');
    let debtEl = document.getElementById('total-debt');
    let customersEl = document.getElementById('total-customers');
    let productsEl = document.getElementById('total-products');

    if (salesEl) salesEl.textContent = formatCurrency(getTodaySalesAmount());
    if (debtEl) debtEl.textContent = formatCurrency(getTotalDebtAmount());
    if (customersEl) customersEl.textContent = (JSON.parse(localStorage.getItem('thecustomers')) || []).length;
    if (productsEl) productsEl.textContent = (JSON.parse(localStorage.getItem('products')) || []).length;
}

// ============================================================
// 🔍 البحث
// ============================================================

function normalizeSearch(text) {
    return String(text).trim().toLowerCase();
}

function searchProducts(value) {
    let normalized = normalizeSearch(value);
    if (normalized === "") {
        updateCurrentList(products);
        return;
    }

    let result = products.filter(p =>
        p.name.toLowerCase().includes(normalized) ||
        p.type.toLowerCase().includes(normalized)
    );

    updateCurrentList(result);
}

function searchHome(value) {
    let normalized = normalizeSearch(value);
    if (normalized === "") {
        showLatestProducts();
        showLatestCustomers();
        return;
    }

    let productsList = JSON.parse(localStorage.getItem("products")) || [];
    let productMatches = productsList.filter(p =>
        p.name.toLowerCase().includes(normalized) ||
        p.type.toLowerCase().includes(normalized)
    );
    showLatestProducts(productMatches);

    let customersList = JSON.parse(localStorage.getItem("thecustomers")) || [];
    let customerMatches = customersList.filter(c =>
        (c.name || "").toLowerCase().includes(normalized) ||
        (c.number || "").toLowerCase().includes(normalized) ||
        (c.price || "").toString().toLowerCase().includes(normalized)
    );
    showLatestCustomers(customerMatches);
}

function initSearchFields() {
    let home = document.getElementById("search-home");
    if (home) {
        home.addEventListener("input", e => searchHome(e.target.value));
    }

    let buying = document.getElementById("search-buying");
    if (buying) {
        buying.addEventListener("input", e => searchProducts(e.target.value));
    }

    let buyingSidebar = document.getElementById("search-buying-sidebar");
    if (buyingSidebar) {
        buyingSidebar.addEventListener("input", e => searchProducts(e.target.value));
    }

    let productsSearch = document.getElementById("search-products");
    if (productsSearch) {
        productsSearch.addEventListener("input", e => searchProducts(e.target.value));
    }
}

initSearchFields();

// ============================================================
// 🗂️ فلتر التصنيفات
// ============================================================

function setupCategoryFilter() {
    let category = document.querySelector('.category');
    if (!category) return;

    let buttons = category.querySelectorAll('button');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.id === 'all') {
                showProducts();
                return;
            }

            let categoryKey = btn.id.trim().toLowerCase();
            let result = products.filter(p => {
                let typeText = String(p.type || "").trim().toLowerCase();
                return typeText.includes(categoryKey);
            });
            showProducts(result);
        });
    });
}

// ============================================================
// 📄 الترقيم (Pagination)
// ============================================================

let currentList = products;
let pagesContainer = null;
let currentPage = 1;
let itemsPerPage = 4;

function updateCurrentList(list) {
    currentList = list;
    currentPage = 1;
    createPagination(currentList);
    showPage(currentList);
}

// عرض الكروت
function showPage(list = currentList) {
    let source = list || currentList;
    let start = (currentPage - 1) * itemsPerPage;
    let pagedItems = source.slice(start, start + itemsPerPage);
    showProducts(pagedItems);
    highlightPage();
}

// إنشاء أرقام الصفحات
function createPagination(list = currentList) {
    if (!pagesContainer) return;

    let totalPages = Math.ceil(list.length / itemsPerPage);
    pagesContainer.innerHTML = "";

    if (totalPages <= 1) {
        return;
    }

    for (let i = 1; i <= totalPages; i++) {
        let btn = document.createElement("button");
        btn.innerText = i;

        btn.onclick = () => {
            currentPage = i;
            showPage(currentList);
        };

        pagesContainer.appendChild(btn);
    }
    highlightPage();
}

// تمييز الصفحة الحالية
function highlightPage() {
    if (!pagesContainer) return;

    let buttons = pagesContainer.querySelectorAll("button");

    buttons.forEach(btn => {
        btn.classList.remove("active");
        if (parseInt(btn.innerText) === currentPage) {
            btn.classList.add("active");
        }
    });
}

// Next / Prev controls
function setupPaginationControls() {
    const nextButton = document.getElementById("next");
    const prevButton = document.getElementById("prev");

    if (nextButton) {
        nextButton.onclick = () => {
            let totalPages = Math.ceil(currentList.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                showPage(currentList);
            }
        };
    }

    if (prevButton) {
        prevButton.onclick = () => {
            if (currentPage > 1) {
                currentPage--;
                showPage(currentList);
            }
        };
    }
}

// ============================================================
// 🔔 الإشعارات
// ============================================================

function showBarannounc(btn) {
    let bar;

    if (btn && btn.parentElement) {
        let container = btn.parentElement;
        bar = container.querySelector(".showannounc");
    } else {
        bar = document.querySelector(".showannounc");
    }

    if (!bar) return;

    bar.classList.toggle("active");
}

function checkNotifications() {

    let bells = document.querySelectorAll(".fa-bell");

    let lowstockProducts = products.filter(p => {
        let stock = parseInt(p.stock, 10);
        return !isNaN(stock) && stock <= 5;
    });

    localStorage.setItem("products", JSON.stringify(products));

    bells.forEach(bell => {

        let container = bell.parentElement;
        let bar = container.querySelector(".showannounc");

        if (!bar) return;

        // تنظيف
        bar.innerHTML = "";

        if (lowstockProducts.length === 0) {
            bell.classList.remove("has-notification");
            bar.classList.remove("active");
            bar.innerHTML = `<div class="notification">لا توجد إشعارات مخزون منخفض</div>`;
            return;
        }

        // تفعيل النقطة
        bell.classList.add("has-notification");
        bell.setAttribute("title", "يوجد منتجات مخزونها منخفض");

        // عرض الإشعارات
        lowstockProducts.forEach(p => {

            let notif = document.createElement("div");
            notif.classList.add("notification");
            notif.innerHTML = `⚠️ <b>${p.name}</b> كمية منخفضة: ${p.stock}`;
            bar.appendChild(notif);

        });

    });

}

// ============================================================
// 🚀 التحميل الأولي — DOMContentLoaded
// ============================================================


document.addEventListener("DOMContentLoaded", () => {
    updateTime();
 



    // =======================
    // 🔐 حالة تسجيل الدخول
    // =======================
    let isLogged = localStorage.getItem("loggedIn");
    let username = localStorage.getItem("username");

    if (isLogged === "true" && username) {
        enableButtons();
    } else {
        disableButtons();
    }

    // عرض اسم المستخدم
    let userEl = document.getElementById("user");
    if (userEl && username) {
        userEl.textContent = username;
    }

    // =======================
    // 📦 عرض المنتجات
    // =======================
    if (document.getElementById("products") ) {
        showProducts();
    }


    let savedCart = localStorage.getItem("cartDOM");

    if(savedCart){
        let container = document.querySelector(".product-cardcard");
        container.innerHTML = savedCart;

        restoreCartEvents(); // مهم جداً
        total();
    }
// الإعدادات الأخرى
    selectCustomer();
    setupCategoryFilter();
    checkNotifications();
    updateDashboardStats();
    showLatestProducts();
    showLatestCustomers();
    showCustomersDebt();
    totalDebt();

    // الترقيم
    pagesContainer = document.getElementById("pages");
    setupPaginationControls();
    createPagination(currentList);
    showPage(currentList);



});



















































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































