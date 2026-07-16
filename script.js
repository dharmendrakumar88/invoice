/*====================================================
    PROFESSIONAL INVOICE GENERATOR
====================================================*/

// ----------------------
// DOM ELEMENTS
// ----------------------

const invoiceBody = document.getElementById("invoiceBody");
const addItemBtn = document.getElementById("addItemBtn");

const subtotalElement = document.getElementById("subtotal");
const grandTotalElement = document.getElementById("grandTotal");

const gstInput = document.getElementById("gst");
const discountInput = document.getElementById("discount");

const invoiceNumberInput = document.getElementById("invoiceNo");
const invoiceDateInput = document.getElementById("invoiceDate");

// ----------------------
// INITIALIZE
// ----------------------

document.addEventListener("DOMContentLoaded", () => {

    generateInvoiceNumber();

    setCurrentDate();

    calculateTotals();

});

// ----------------------
// INVOICE NUMBER
// ----------------------

function generateInvoiceNumber(){

    const today = new Date();

    const yyyy = today.getFullYear();

    const mm = String(today.getMonth()+1).padStart(2,'0');

    const dd = String(today.getDate()).padStart(2,'0');

    const random = Math.floor(Math.random()*900)+100;

    invoiceNumberInput.value =
        `INV-${yyyy}${mm}${dd}-${random}`;

}

// ----------------------
// CURRENT DATE
// ----------------------

function setCurrentDate(){

    const today = new Date().toISOString().split("T")[0];

    invoiceDateInput.value = today;

}

// ----------------------
// CREATE NEW ROW
// ----------------------

function createRow(){

    const row = document.createElement("tr");

    row.innerHTML = `

<td>

<input
class="description"
type="text"
placeholder="Product Name">

</td>

<td>

<input
class="qty"
type="number"
value="1"
min="1">

</td>

<td>

<input
class="price"
type="number"
value="0"
min="0">

</td>

<td>

<input
class="amount"
type="text"
value="0.00"
readonly>

</td>

<td>

<button class="deleteBtn">

<i class="fa-solid fa-trash"></i>

</button>

</td>

`;

    invoiceBody.appendChild(row);

}

// ----------------------
// ADD ITEM BUTTON
// ----------------------

addItemBtn.addEventListener("click", ()=>{

    createRow();

    calculateTotals();

});

// ----------------------
// DELETE ROW
// ----------------------

invoiceBody.addEventListener("click",(e)=>{

    if(!e.target.closest(".deleteBtn")) return;

    const rows = invoiceBody.querySelectorAll("tr");

    if(rows.length===1){

        alert("At least one item is required.");

        return;

    }

    e.target.closest("tr").remove();

    calculateTotals();

});

// ----------------------
// LIVE CALCULATION
// ----------------------

invoiceBody.addEventListener("input",(e)=>{

    if(

        e.target.classList.contains("qty")

        ||

        e.target.classList.contains("price")

    ){

        calculateTotals();

    }

});

// ----------------------
// GST & DISCOUNT
// ----------------------

gstInput.addEventListener("input",calculateTotals);

discountInput.addEventListener("input",calculateTotals);

// ----------------------
// CALCULATE TOTALS
// ----------------------

function calculateTotals(){

    let subtotal = 0;

    const rows = invoiceBody.querySelectorAll("tr");

    rows.forEach(row=>{

        const qty = parseFloat(

            row.querySelector(".qty").value

        ) || 0;

        const price = parseFloat(

            row.querySelector(".price").value

        ) || 0;

        const amount = qty * price;

        row.querySelector(".amount").value =
            amount.toFixed(2);

        subtotal += amount;

    });

    subtotalElement.textContent =
        `₹${subtotal.toFixed(2)}`;

    const gst =
        parseFloat(gstInput.value) || 0;

    const discount =
        parseFloat(discountInput.value) || 0;

    const gstAmount =
        subtotal * gst / 100;

    const total =
        subtotal + gstAmount - discount;

    grandTotalElement.textContent =
        `₹${total.toFixed(2)}`;

}

/*====================================================
    PART 3.2
    LOCAL STORAGE + SAVE + LOAD + CLEAR
====================================================*/

const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");

const STORAGE_KEY = "professional_invoice_v1";

// ----------------------
// SAVE BUTTON
// ----------------------

saveBtn.addEventListener("click", () => {

    saveInvoice();

    alert("Invoice saved successfully!");

});

// ----------------------
// AUTO SAVE
// ----------------------

document.addEventListener("input", () => {

    saveInvoice();

});

// ----------------------
// SAVE INVOICE
// ----------------------

function saveInvoice(){

    const rows = [];

    invoiceBody.querySelectorAll("tr").forEach(row=>{

        rows.push({

            description:
                row.querySelector(".description").value,

            qty:
                row.querySelector(".qty").value,

            price:
                row.querySelector(".price").value

        });

    });

    const invoice = {

        invoiceNo:
            invoiceNumberInput.value,

        invoiceDate:
            invoiceDateInput.value,

        companyName:
            document.getElementById("companyName").value,

        companyAddress:
            document.getElementById("companyAddress").value,

        companyGST:
            document.getElementById("companyGST").value,

        companyEmail:
            document.getElementById("companyEmail").value,

        companyPhone:
            document.getElementById("companyPhone").value,

        clientName:
            document.getElementById("clientName").value,

        clientAddress:
            document.getElementById("clientAddress").value,

        clientEmail:
            document.getElementById("clientEmail").value,

        clientPhone:
            document.getElementById("clientPhone").value,

        gst:
            gstInput.value,

        discount:
            discountInput.value,

        notes:
            document.getElementById("notes").value,

        rows

    };

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(invoice)

    );

}

// ----------------------
// LOAD INVOICE
// ----------------------

function loadInvoice(){

    const data = localStorage.getItem(STORAGE_KEY);

    if(!data){

        return;

    }

    const invoice = JSON.parse(data);

    invoiceNumberInput.value = invoice.invoiceNo || "";
    invoiceDateInput.value = invoice.invoiceDate || "";

    document.getElementById("companyName").value =
        invoice.companyName || "";

    document.getElementById("companyAddress").value =
        invoice.companyAddress || "";

    document.getElementById("companyGST").value =
        invoice.companyGST || "";

    document.getElementById("companyEmail").value =
        invoice.companyEmail || "";

    document.getElementById("companyPhone").value =
        invoice.companyPhone || "";

    document.getElementById("clientName").value =
        invoice.clientName || "";

    document.getElementById("clientAddress").value =
        invoice.clientAddress || "";

    document.getElementById("clientEmail").value =
        invoice.clientEmail || "";

    document.getElementById("clientPhone").value =
        invoice.clientPhone || "";

    document.getElementById("notes").value =
        invoice.notes || "";

    gstInput.value = invoice.gst || 18;

    discountInput.value = invoice.discount || 0;

    invoiceBody.innerHTML = "";

    invoice.rows.forEach(item=>{

        createRow();

        const lastRow =
            invoiceBody.lastElementChild;

        lastRow.querySelector(".description").value =
            item.description;

        lastRow.querySelector(".qty").value =
            item.qty;

        lastRow.querySelector(".price").value =
            item.price;

    });

    calculateTotals();

}

// ----------------------
// CLEAR INVOICE
// ----------------------

clearBtn.addEventListener("click",()=>{

    const confirmDelete = confirm(

        "Clear the current invoice?"

    );

    if(!confirmDelete){

        return;

    }

    localStorage.removeItem(STORAGE_KEY);

    document.querySelectorAll("input").forEach(input=>{

        if(
            input.id === "invoiceNo"
            ||
            input.id === "invoiceDate"
        ){
            return;
        }

        if(input.type==="number"){

            input.value = 0;

        }else{

            input.value = "";

        }

    });

    document.querySelectorAll("textarea")
        .forEach(area=>area.value="");

    invoiceBody.innerHTML="";

    createRow();

    generateInvoiceNumber();

    setCurrentDate();

    gstInput.value = 18;

    discountInput.value = 0;

    calculateTotals();

});

// ----------------------
// LOAD SAVED DATA
// ----------------------

window.addEventListener("load",()=>{

    loadInvoice();

});

/*====================================================
    PART 3.3
    PRINT + PDF + FINAL POLISH
====================================================*/

const printBtn = document.getElementById("printBtn");
const pdfBtn = document.getElementById("pdfBtn");

// ----------------------
// PRINT
// ----------------------

printBtn.addEventListener("click", () => {

    saveInvoice();

    window.print();

});

// ----------------------
// PDF DOWNLOAD
// ----------------------

pdfBtn.addEventListener("click", () => {

    saveInvoice();

    const element = document.querySelector(".container");

    const invoiceNo = invoiceNumberInput.value || "invoice";

    const options = {

        margin: 0.5,

        filename: `${invoiceNo}.pdf`,

        image: {

            type: "jpeg",

            quality: 1

        },

        html2canvas: {

            scale: 2,

            useCORS: true,

            scrollY: 0

        },

        jsPDF: {

            unit: "in",

            format: "a4",

            orientation: "portrait"

        }

    };

    html2pdf().set(options).from(element).save();

});

// ----------------------
// SHORTCUTS
// ----------------------

document.addEventListener("keydown", (e) => {

    // Ctrl + S
    if (e.ctrlKey && e.key.toLowerCase() === "s") {

        e.preventDefault();

        saveInvoice();

        alert("Invoice Saved");

    }

    // Ctrl + P
    if (e.ctrlKey && e.key.toLowerCase() === "p") {

        e.preventDefault();

        window.print();

    }

});

// ----------------------
// PREVENT NEGATIVE VALUES
// ----------------------

document.addEventListener("input", (e) => {

    if (
        e.target.classList.contains("qty") ||
        e.target.classList.contains("price")
    ) {

        if (parseFloat(e.target.value) < 0) {

            e.target.value = 0;

            calculateTotals();

        }

    }

    if (e.target.id === "gst") {

        if (parseFloat(e.target.value) < 0)
            e.target.value = 0;

        if (parseFloat(e.target.value) > 100)
            e.target.value = 100;

        calculateTotals();

    }

    if (e.target.id === "discount") {

        if (parseFloat(e.target.value) < 0)
            e.target.value = 0;

        calculateTotals();

    }

});

// ----------------------
// FORMAT CURRENCY
// ----------------------

function formatCurrency(value) {

    return Number(value).toLocaleString("en-IN", {

        style: "currency",

        currency: "INR",

        minimumFractionDigits: 2

    });

}

// ----------------------
// UPDATE DISPLAY
// ----------------------

const originalCalculate = calculateTotals;

calculateTotals = function () {

    let subtotal = 0;

    const rows = invoiceBody.querySelectorAll("tr");

    rows.forEach(row => {

        const qty = parseFloat(
            row.querySelector(".qty").value
        ) || 0;

        const price = parseFloat(
            row.querySelector(".price").value
        ) || 0;

        const amount = qty * price;

        row.querySelector(".amount").value =
            amount.toFixed(2);

        subtotal += amount;

    });

    const gst = parseFloat(gstInput.value) || 0;

    const discount =
        parseFloat(discountInput.value) || 0;

    const gstAmount =
        subtotal * gst / 100;

    const total =
        subtotal + gstAmount - discount;

    subtotalElement.textContent =
        formatCurrency(subtotal);

    grandTotalElement.textContent =
        formatCurrency(total);

};

// ----------------------
// INITIAL CALCULATION
// ----------------------

calculateTotals();

console.log(
    "%cProfessional Invoice Generator Ready",
    "color:#2563eb;font-size:18px;font-weight:bold;"
);

console.log("Developed using HTML, CSS & JavaScript");