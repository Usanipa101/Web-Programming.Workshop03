
// =====================================
// W02 : Variables and Console
// =====================================

const productName = "Keyboard";
const price = 450;
let quantity = 3;

console.log(productName);
console.log(price);
console.log(quantity);


// =====================================
// W03 : Array of Objects
// =====================================

const products = [
    { id: 1, name: "Keyboard", price: 450, quantity: 3 },
    { id: 2, name: "Mouse", price: 250, quantity: 5 },
    { id: 3, name: "Monitor", price: 3500, quantity: 2 }
];

console.table(products);


// =====================================
// W04 : Functions
// =====================================

function calculateTotal(price, quantity) {
    return price * quantity;
}

function checkStock(quantity) {

    if (quantity === 0) {
        return "สินค้าหมด";
    }

    if (quantity < 5) {
        return "สินค้าใกล้หมด";
    }

    return "สินค้าพร้อมขาย";
}


// ทดสอบการคำนวณ
for (const product of products) {

    console.log(
        product.name,
        calculateTotal(product.price, product.quantity),
        checkStock(product.quantity)
    );
}


// =====================================
// W05-W06 : DOM and Render Products
// =====================================

const list = document.querySelector("#productList");

function renderProducts() {

    list.replaceChildren();

    for (const product of products) {

        const row = document.createElement("tr");

        const values = [
            product.name,
            product.price,
            product.quantity,
            calculateTotal(product.price, product.quantity),
            checkStock(product.quantity)
        ];

        for (const value of values) {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);
        }

        list.appendChild(row);
    }
}


// =====================================
// W09 : Calculate and Display Summary
// =====================================

function updateSummary() {

    let total = 0;
    let units = 0;
    let lowStock = 0;

    for (const p of products) {

        total += calculateTotal(p.price, p.quantity);
        units += p.quantity;

        if (p.quantity >= 1 && p.quantity <= 4) {
            lowStock++;
        }
    }

    document.querySelector("#count").textContent =
        products.length;

    document.querySelector("#units").textContent =
        units;

    document.querySelector("#total").textContent =
        total.toLocaleString("en-US", {
            maximumFractionDigits: 2
        });

    document.querySelector("#lowStock").textContent =
        lowStock;
}


// แสดงตารางและข้อมูลสรุปตอนเริ่มต้น
renderProducts();
updateSummary();


// =====================================
// W07-W08 : Form Submit Event
// =====================================

const form = document.querySelector("#productForm");
const message = document.querySelector("#message");

form.addEventListener("submit", event => {

    event.preventDefault();

    const data = new FormData(form);

    const name = String(data.get("name")).trim();

    const price = Number(data.get("price"));

    const quantity = Number(data.get("quantity"));


    // ตรวจสอบข้อมูล
    if (
        !name ||
        data.get("price") === "" ||
        data.get("quantity") === "" ||
        !Number.isFinite(price) ||
        price <= 0 ||
        !Number.isInteger(quantity) ||
        quantity <= 0
    ) {

        message.textContent = "ข้อมูลไม่ถูกต้อง";

        return;
    }


    // เพิ่มสินค้าเข้า Array
    products.push({
        id: products.length + 1,
        name: name,
        price: price,
        quantity: quantity
    });


    // อัปเดตตารางสินค้า
    renderProducts();


    // อัปเดตข้อมูลสรุป
    updateSummary();


    // ล้างแบบฟอร์ม
    form.reset();


    // แสดงข้อความแจ้งเตือน
    message.textContent =
        "เพิ่มสินค้าแล้ว (ข้อมูลใหม่บนตาราง)";


    // แสดงผลใน Console
    console.log("เพิ่มสินค้า:", name, price, quantity);

});
