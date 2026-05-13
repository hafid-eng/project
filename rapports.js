
function generateReports() {

    let invoices = JSON.parse(localStorage.getItem("invoices")) || [];
    let products = JSON.parse(localStorage.getItem("products")) || [];

 products.forEach(p => {
    document.getElementById("quantityproducts").innerHTML += `<div>📦 ${p.name}: ${p.stock} في المخزون</div>`;
        
    });  




    // 📦 العناصر
    let cashDay = document.getElementById("cashsalesday");
    let cashMonth = document.getElementById("cashsalesmonth");
    let creditDay = document.getElementById("creditsalesday");
    let creditMonth = document.getElementById("creditsalesmonth");

    if (!cashDay || !cashMonth || !creditDay || !creditMonth) {
        console.log("❌ عناصر التقارير غير موجودة");
        return;
    }

    // 🔄 تصفير
    cashDay.innerHTML = "";
    cashMonth.innerHTML = "";
    creditDay.innerHTML = "";
    creditMonth.innerHTML = "";

    let today = new Date();
    let todayStr = today.toISOString().split("T")[0];

    let currentMonth = today.getMonth();
    let currentYear = today.getFullYear();

    let cashDayTotal = 0;
    let cashMonthTotal = 0;
    let creditDayTotal = 0;
    let creditMonthTotal = 0;

    invoices.forEach(inv => {

        // 🔄 تحويل التاريخ
        let parts = inv.date.split(" ");
        let [day, month, year] = parts[0].split("/");
        let invDate = new Date(`${year}-${month}-${day}`);
        let invDayStr = invDate.toISOString().split("T")[0];

        let isToday = invDayStr === todayStr;
        let isMonth = invDate.getMonth() === currentMonth &&
                      invDate.getFullYear() === currentYear;

        // 💰 كاش
        if (inv.typeoperat === "cash") {
            if (isToday) cashDayTotal += inv.total;
            if (isMonth) cashMonthTotal += inv.total;
        }

        // 💳 دين
        if (inv.typeoperat === "credit") {
            if (isToday) creditDayTotal += inv.total;
            if (isMonth) creditMonthTotal += inv.total;
        }
    });

    // 📊 عرض النتائج
    cashDay.innerHTML   =   `💰 ${Number(cashDayTotal).toLocaleString('en-US')} دج`;
    cashMonth.innerHTML = `💰 ${Number(cashMonthTotal).toLocaleString('en-US')} دج`;

    creditDay.innerHTML = `💳 ${Number(creditDayTotal).toLocaleString('en-US')} دج`;
    creditMonth.innerHTML = `💳 ${Number(creditMonthTotal).toLocaleString('en-US')} دج`;
}


function drawChart() {
    
    let invoices = JSON.parse(localStorage.getItem("invoices")) || [];

    let labels = [];
    let cashData = [];
    let creditData = [];

    let dataByDate = {};
    
    invoices.forEach(inv => {

        // 🔄 تحويل التاريخ
        let parts = inv.date.split(" ");
        let [day, month, year] = parts[0].split("/");
        let dateKey = `${year}-${month}-${day}`;

        if (!dataByDate[dateKey]) {
            dataByDate[dateKey] = { cash: 0, credit: 0 };
        }

        if (inv.typeoperat === "cash") {
            dataByDate[dateKey].cash += inv.total;
        }

        if (inv.typeoperat === "credit") {
            dataByDate[dateKey].credit += inv.total;
        }
    });

    // ترتيب حسب التاريخ
    let sortedDates = Object.keys(dataByDate).sort();

    sortedDates.forEach(date => {
        labels.push(date);
        cashData.push(dataByDate[date].cash);
        creditData.push(dataByDate[date].credit);
    });

    let ctx = document.getElementById("salesChart");

    new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [
                {
                    label: "💰 كاش",
                    data: cashData
                },
                {
                    label: "💳 دين",
                    data: creditData
                }
            ]
        },
        options: {
            responsive: true
        }
    });
  
   

}

        document.addEventListener("DOMContentLoaded", () => {
            generateReports();
             drawChart();
        });
localStorage.getItem("invoices")