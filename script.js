// رسالة ترحيب تختفي بعد 5 ثواني
window.onload = function() {
    setTimeout(() => {
        const dialog = document.getElementById("dialog");
        if(dialog) dialog.style.display = "none";
    }, 5000);
};

// كل المنتجات لكل قسم
const productsData = {
    "pubg": {
        "60شده": 45,
        "120شده": 100,
        "325شده": 220,
        "كريستاله حمرا": 140,
        "سيزون": 210,
        "برايم عادي": 45
    },
    "freefire": {
        "عضويه اسبوعيه": 75,
        "عضويه شهريه": 350,
        "عضويه اسبوعي مخفف": 20,
        "دروب دولار": 50
    },
    "telegram": {
        "اشتراك تيلجرام مميز شهر": 200,
        "بوتات مجال اختراق 100بوت": 20,
        "بوت خلع ملابس": 50
    },
    "recharge": {
        "كرت فكه 17ج": 17,
        "كرت فكه 22ج": 22,
        "كرت فكه 28ج": 28,
        "تجديد باقه فليكس 105ج": 105,
        "تجديد باقه فليكس 215ج": 215,
        "تجديد باقه فليكس 430ج": 430
    },
    "logos": {
        "اللوجو": 25,
        "حزمه 3 لوجهات": 65,
        "الاستيكر": 10,
        "حزمه 3 استيكرات": 25,
        "بانر للواتس اعمال": 15
    }
};

// لتحديث السعر عند اختيار المنتج
function updateProduct(section) {
    const select = document.getElementById("productSelect");
    document.getElementById("price").textContent = productsData[section][select.value];
}

// فتح شات واتس (والتليجرام إذا موجود)
function openChat(section) {
    const select = document.getElementById("productSelect");
    const product = select.value;
    const price = productsData[section][product];
    const id = document.getElementById("accountID").value;

    // ارقام واتس حسب القسم
    let waNumber = "01284070117"; // الافتراضي لكل الأقسام
    if(section === "logos") waNumber = "201204390990"; // قسم التصميمات فقط

    let tgUser = "@K_A_P_OO7"; // تليجرام

    const message = `المنتج: ${product}\nالسعر: ${price}ج\nID: ${id}`;

    // افتح واتساب
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`, "_blank");

    // افتح تليجرام فقط للقسم الخاص بالتليجرام
    if(section === "telegram") {
        window.open(`https://t.me/${tgUser}?text=${encodeURIComponent(message)}`, "_blank");
    }
}