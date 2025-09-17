let products = [
    {sku: "Xbox",
    name: "Xbox Series X",
    category: "Consoles",
    price: 499.99,
    inventory: 200000},

    {sku: "Playstation",
    name: "Playstation 5",
    category: "Consoles",
    price: 499.99,
    inventory: 100000},

    {sku: "Nintendo",
    name: "Nintendo Switch",
    category: "Nintendo",
    price: 499.99,
    inventory: 550000},

    {sku: "PC",
    name: "Gaming PC",
    category: "Computers",
    price: 1999.99,
    inventory: 50000},

    {sku: "Iphone",
    name: "Iphone 15 Pro",
    category: "Phones",
    price: 999.99,
    inventory: 50000},
]
for (let product of products) {
    let discount = 0;
    switch (product.category){
    case "Consoles":
        discount = 0.20; // 20% discount
        break;
    case "Nintendo":
        discount = 0.10; // 10% discount
        break;
    case "Computers":
        discount = 0.05; // 5% discount
        break;
    case "Phones":
        discount = 0.25; // 25% discount
        break;
    }
    let promoPrice = product.price * (1-discount)
    product.promoPrice = promoPrice.toFixed(2);
};


    console.log(products);

    const customers = [
    {   id: 1,
        customerType: "Regular",
        couponCode: "SAVE10",
        taxRate: 0.07,
        cart : [{sku: "Iphone", qty: 2}, {sku: "Xbox", qty: 3}]},

    {   id: 2,
        customerType: "Student",
        couponCode: "STUDENT15",
        taxRate: 0.07,
        cart : [{sku: "Playstation", qty: 4}, {sku: "Xbox", qty: 3}]},

    {   id: 3,
        customerType: "Senior",
        couponCode: "SENIOR15",
        taxRate: 0.07,
        cart : [{sku: "Nintendo", qty: 2}, {sku: "PC", qty: 1}]},
    ];
