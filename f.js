




// =======================
// 🔤 الحروف العربية
// =======================
let arabicLetters = [
'ا','ب','ت','ث','ج','ح','خ','د','ذ','ر','ز','س','ش',
'ص','ض','ط','ظ','ع','غ','ف','ق','ك','ل','م','ن','ه','و','ي'
];

// =======================
// 📦 البيانات
// =======================
let thecustomers = JSON.parse(localStorage.getItem("thecustomers")) || [];


function getInvoices() {
    return JSON.parse(localStorage.getItem("invoices")) || [];
}

function saveInvoices(data) {
    localStorage.setItem("invoices", JSON.stringify(data));
}

// =======================
// 🚀 عند تحميل الصفحة
// =======================
document.addEventListener("DOMContentLoaded", () => {
    showItemsByLetter();
    showCustomers();
});

// =======================
// 🔤 عرض الحروف
// =======================
function showItemsByLetter() {
    let container = document.getElementById("letters-container");
    if (!container) return;

    container.innerHTML = "";

    // زر الكل
    let allBtn = document.createElement("button");
    allBtn.textContent = "الكل";
    allBtn.onclick = () => showCustomers();
    container.appendChild(allBtn);

    // الحروف
    arabicLetters.forEach(letter => {
        let btn = document.createElement("button");
        btn.textContent = letter;

        btn.addEventListener("click", () => {
            filterByLetter(letter);
        });

        container.appendChild(btn);
    });
}

// =======================
// 🧠 تنظيف النص (حل مشكلة الهمزات)
// =======================
function normalize(text) {
    return text.trim().replace(/[أإآ]/g, "ا");
}

// =======================
// 🔍 فلترة بالحرف
// =======================
function filterByLetter(letter) {
    let filtered = thecustomers.filter(c => {
        if (!c.name) return false;

        let name = normalize(c.name);
        return name.startsWith(letter);
    });

    showCustomers(filtered);
}

// =======================
// ➕ إضافة زبون
// =======================
function addthisCustomer(e) {
    e.preventDefault();

    let name = document.getElementById('name').value;
    let price = document.getElementById('price').value;
    let number = document.getElementById('number').value;

    if (name && price && number) 
        {
        let newCustomer = {
            id: Date.now(),
            name: name.trim(),
            price,
            number,
            createdAt: new Date().toISOString()
        };

        // ✅ نضيف ثم نحفظ
        thecustomers.push(newCustomer);
        localStorage.setItem("thecustomers", JSON.stringify(thecustomers));

        showCustomers();

        // تفريغ الحقول (أفضل من logout)
        document.getElementById('name').value = "";
        document.getElementById('price').value = "";
        document.getElementById('number').value = "";

        logout();
closeForm()
    } else {
        alert('لم يتم إدخال المعلومات كاملة');
    }
}

// =======================
// 🧾 عرض الزبائن
// =======================
function showCustomers(list = thecustomers) {
    let container = document.getElementById("customers");
    if (!container) return;

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>لا توجد زبائن</p>";
        return;
    }

    list.forEach((c) => {

        let firstLetter = c.name.trim().charAt(0);

        let card = document.createElement("div");
        card.classList.add("customer");

        card.innerHTML = `
            <div class="info-customer">
                <p>${firstLetter}</p>
                <div class="name-timecustomer">
                    <p>${c.name}</p>
                    <span> الدين : ${c.price} دج</span>
                    <span> رقم الهاتف : ${c.number}</span>
                </div>
            </div>

            <div class="button">
                <button onclick="details(${c.id})">تفاصيل</button>
                <button onclick="printPage()">طباعة</button>
                <button onclick="downloadPDF()">PDF</button>
                <button onclick="updateCustomers(${c.id})">تعديل</button>
                <button onclick="deleteCustomer(${c.id})">حذف</button>
            </div>
        `;

        container.appendChild(card);
    });
}
function showCustomersDebt(list = thecustomers) {
    let container = document.getElementById("customers");
    if (!container) return;

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>لا توجد زبائن</p>";
        return;
    }

    list.forEach((c) => {

        let firstLetter = c.name.trim().charAt(0);

        let card = document.createElement("div");
        card.classList.add("customer");

        card.innerHTML = `
            <div class="info-customer">
                <p>${firstLetter}</p>
                <div class="name-timecustomer">
                    <p>${c.name}</p>
                    <span> الدين : ${c.price} دج</span>
                    <span> رقم الهاتف : ${c.number}</span>
                </div>
            </div>

            <div class="button">
                <button onclick="details(${c.id})">تفاصيل</button>
                <button onclick="printPage()">طباعة</button>
                <button onclick="downloadPDF()">PDF</button>
                <button onclick="updateCustomers(${c.id})">تعديل</button>
                <button onclick="deleteCustomer(${c.id})">حذف</button>
            </div>
        `;

        container.appendChild(card);
    });
}

function updateCustomers(id){

   let custom = thecustomers.find(c => c.id === id);
    let newNumber = prompt("أدخل الرقم الجديد:", custom.number);
    let newPrice = prompt("أدخل الدين الجديد:", custom.price);

     if(newNumber){  
        custom.number = (newNumber);
        localStorage.setItem("thecustomers", JSON.stringify(thecustomers));
        showCustomers();
    }
    if(newPrice){
        custom.price = (newPrice);
         localStorage.setItem("thecustomers", JSON.stringify(thecustomers));
           showCustomers();
    }
    if(newPrice === ''){
        alert('لم يتم إدخال دين جديد');
    return;
    }
}

// =======================
// 🗑️ حذف زبون
// =======================
function deleteCustomer(id) {
    thecustomers = thecustomers.filter(c => c.id !== id);
    localStorage.setItem("thecustomers", JSON.stringify(thecustomers));
    showCustomers();
    if (typeof showLatestCustomers === 'function') {
        showLatestCustomers();
    }
}
function addCustomer() {
    document.getElementById("overlay").style.display = "block";
    document.getElementById("form").style.display = "flex";
}
document.getElementById("overlay").addEventListener("click", closeForm);


function closeForm() {
    document.getElementById("overlay").style.display = "none";
    document.getElementById("form").style.display = "none";
}
function details(id) {
    let thecustomers = JSON.parse(localStorage.getItem("thecustomers")) || [];
    let invoices = getInvoices();

    let cust = thecustomers.find(c => c.id === id);
    if (!cust) return;

    // 🔥 نجمع كل المنتجات (items) لهذا الزبون
    let allItems = [];

    invoices.forEach(inv => {
        inv.items.forEach(item => {
            if (item.thecustomer === cust.name) {
                allItems.push({
                    name: item.name,
                    price: item.price,
                    qty: item.qty,
                    total: item.total,
                    date: inv.date
                });
            }
        });
    });

    // 🖥️ عرض النتيجة
    let card = document.createElement("div");
    card.classList.add("infocustm");

    card.innerHTML = `
        <h2>${cust.name}</h2>
        <p>الدين: ${cust.price} دج</p>
        <p>الهاتف: ${cust.number}</p>
        <button class="close">x</button>
        <hr>

        <h3>المشتريات:</h3>

        ${allItems.length > 0 ? allItems.map(item => `
            <div style="margin-bottom:10px;">
                <p>📦 ${item.name}</p>
                <p>💰 ${item.price} دج × ${item.qty}</p>
                <p>📊 الإجمالي: ${item.total} دج</p>
                <p>📅 ${item.date}</p>
                <hr>
            </div>
        `).join("") : "<p>لا توجد مشتريات</p>"}
    `;
    card.querySelector(".close").addEventListener("click", () => {
        card.remove();
    });

    document.body.appendChild(card);

}

function printAllCards() {
    let element = document.querySelector(".infocustm");

    if (!element || element.innerHTML.trim() === "") {
        alert("لا توجد بيانات للطباعة");
        return;
    }

    let win = window.open("", "", "width=900,height=700");

    win.document.write(`
        <html>
        <head>
            <title>طباعة</title>
            <style>
                body {
                    font-family: Arial;
                    padding: 20px;
                }
                div {
                    margin-bottom: 10px;
                    border-bottom: 1px solid #ccc;
                    padding-bottom: 10px;
                }
            </style>
        </head>
        <body>
            ${element.innerHTML}
        </body>
        </html>
    `);

    win.document.close();
    win.focus();
    win.print();
}
function downloadPDF() {
    let element = document.querySelector(".infocustm");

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
//     // if (cust) {
//     //     invoices.map(i => {
//     //         if (i.id === cust.id) {
//     //             alert(
//     //                 "الاسم: " + cust.name +
//     //                 "\nالدين: " + cust.price + " دج" +
//     //                 "\nالهاتف: " + cust.number +
//     //                 "\nالملاحظات: " + cust.remark +
//     //                 "\nتاريخ آخر عملية: " + i.date 
//     //             );
//     //         }
//     //     });


// }
   



// document.addEventListener("DOMContentLoaded", () => {
//     showCustomers();
// });
// // =======================
// // 🔤 الحروف العربية
// // =======================
// let arabicLetters = [
// 'ا','ب','ت','ث','ج','ح','خ','د','ذ','ر','ز','س','ش',
// 'ص','ض','ط','ظ','ع','غ','ف','ق','ك','ل','م','ن','ه','و','ي'
// ];

// // =======================
// // 📦 البيانات
// // =======================
// let thecustomers = JSON.parse(localStorage.getItem("thecustomers")) || [];

// // =======================
// // 🚀 عند تحميل الصفحة
// // =======================
// document.addEventListener("DOMContentLoaded", () => {
//     showItemsByLetter();
//     showCustomers();
// });

// // =======================
// // 🔤 عرض الحروف
// // =======================
// function showItemsByLetter() {
//     let container = document.getElementById("letters-container");

//     if (!container) return;

//     container.innerHTML = "";

//     // زر الكل
//     let allBtn = document.createElement("button");
//     allBtn.textContent = "الكل";
//     allBtn.classList.add("letter-btn");
//     allBtn.onclick = () => showCustomers();
//     container.appendChild(allBtn);

//     // الحروف
//     arabicLetters.forEach(letter => {
//         let btn = document.createElement("button");
//         btn.classList.add("letter-btn");
//         btn.textContent = letter;

//         btn.addEventListener("click", () => {
//             filterByLetter(letter);
//         });

//         container.appendChild(btn);
//     });
// }

// // =======================
// // 🧠 تنظيف النص (حل مشكلة الهمزات)
// // =======================
// // function normalize(text) {
// //     return text.trim().replace(/[أإآ]/g, "ا");
// // }

// // // =======================
// // // 🔍 فلترة بالحرف
// // // =======================
// // function filterByLetter(letter) {
// //     let filtered = customers.filter(c => {
// //         if (!c.name) return false;

// //         let name = normalize(c.name);
// //         return name.startsWith(letter);
// //     });

// //     showCustomers(filtered);
// // }

// // =======================
// // 🧾 عرض الزبائن
// // =======================
// function addthisCustomer(e) {
//     e.preventDefault();

//     let name = document.getElementById('name').value;
//     let price = document.getElementById('price').value;
//     let number = document.getElementById('number').value;

//     if (name && price && number) {

//         let newCustomer = {
//             id: Date.now(),
//             name: name.trim(),
//             price,
//             number
//         };

//         localStorage.setItem("thecustomers", JSON.stringify(thecustomers));
//         thecustomers.push(newCustomer);

//         showCustomers();

       
//         logout();

//     } else {
//         alert('لم يتم إدخال المعلومات كاملة');
//     }
// }
// function showCustomers(list = thecustomers) {
//     let container = document.getElementById("customers");
//     if (!container) return;

//     container.innerHTML = "";

//     if (list.length === 0) {
//         container.innerHTML = "<p>لا توجد زبائن</p>";
//         return;
//     }

//     list.forEach((c) => {

//         let firstLetter = c.name.trim().charAt(0);

//         let card = document.createElement("div");
//         card.classList.add("customer");

//         card.innerHTML = `
//             <div class="info-customer">
//                 <p>${firstLetter}</p>
//                 <div class="name-timecustomer">
//                     <p>${c.name}</p>
//                     <span>${c.price} دج</span>
//                     <span>${c.number}</span>
//                 </div>
//             </div>

//             <div class="button">
//                 <button onclick="showDetails(${c.id})">التفاصيل</button>
//                 <button onclick="deleteCustomer(${c.id})">حذف</button>
//             </div>
//         `;

//         container.appendChild(card);
//     });
// }

// =======================
// ➕ إضافة زبون
// =======================

// // =======================
// // ❌ حذف زبون
// // =======================
// function deleteCustomer(id) {
//     customers = customers.filter(c => c.id !== id);
//     localStorage.setItem("customers", JSON.stringify(customers));
//     showCustomers();
// }

// // =======================
// // 🔍 تفاصيل
// // =======================
// function showDetails(id) {
//     let c = customers.find(c => c.id === id);
//     if (c) {
//         alert(
//             "الاسم: " + c.name +
//             "\nالدين: " + c.price + " دج" +
//             "\nالهاتف: " + c.number
//         );
//     }
// }

// =======================
// 🪟 فتح / غلق الفورم
// =======================
