'use strict'

function printMessage(message) {
    console.log(message);
}

let products = new Set();
let orders = new Map();
let logProductChanges = new WeakMap();
let customers = new WeakSet();

function addProduct(productName, productPrice, productAmount) {
    let newId = products.size;
    products.add({
        id: newId,
        name: productName,
        price: productPrice,
        amount: productAmount,
    });
}

function removeProduct(productId) {
    let product = null;
    for (let elem of products) {
        if (elem.id === productId) {
            product = elem;
            break;
        }
    }
    products.delete(product);
}

function printAll(collection) {
    for (let elem of collection) {
        printMessage(elem);
    }
}

/*function printAllSet(collection) {
    printMessage(collection.entries());
}*/

function updateProduct(productName, newPrice = NaN, newAmount = NaN) {
    let product = findProduct(productName);
    if (product === null) {
        addProduct(productName, newPrice, newAmount);
        return;
    }
    if (isNaN(newPrice)) {
        newPrice = product.price;
    }
    if (isNaN(newAmount)) {
        newAmount = product.amount;
    }
    logProductChanges.set({ id: product.id }, product);
    product.price = newPrice;
    product.amount = newAmount;
}

function findProduct(productName) {
    for (let elem of products) {
        if (elem.name === productName) {
            return elem;
        }
    }
    return null;
}

function orderProduct(productName, customer) {
    customers.add(customer);
    if(tryDecreaseProductAmount(productName, 1)) {
        orders.set({
            id: orders.size + 1,
            product: productName,
        }, customer);
    }
}

function tryDecreaseProductAmount(productName, number) {
    let product = findProduct(productName);
    if (product === null) {
        return false;
    }
    if (product.amount - number < 0) {
        return false;
    }
    product.amount = product.amount - number;
    if (product.amount === 0) {
        products.delete(product);
    }
    return true;
}

addProduct("Boots Edea Piano", 559.50,50);
addProduct("E - gloves with anticut", 39.00,27);
addProduct("Gloves", 19.00,3);
addProduct("Yunnice skating knee pads", 38.50,50);
addProduct("Jacket Green Sagester", 66.00,50);

updateProduct("Gloves", 40);
updateProduct("E - gloves with anticut", 41.50, 77);

removeProduct(3);

printMessage(findProduct("Yunnice skating knee pads"));

let customerYe = { name: 'Ye' };
let customerIi = { name: 'Ii' };

orderProduct("Gloves", { name: 'Aa' });
orderProduct("Gloves", customerYe);
orderProduct("Yunnice skating knee pads", { name: 'Ivi' });
orderProduct("Yunnice skating knee pads", { name: 'U' });
orderProduct("Jacket Green Sagester", { name: 'U' });

customerIi = null;
printMessage("Ivi removed");
printMessage("customers contains Ivi? " + customers.has(customerIi));
printMessage("customers contains Ye? " + customers.has(customerYe));

printMessage("all products:");
printAll(products);

printMessage("all orders:");
printAll(orders);

printMessage("logProductChanges contains id=1 " + logProductChanges.has({id:1}));
printMessage("logProductChanges contains id=2 " + logProductChanges.has({id:2}));
printMessage("logProductChanges contains id=3 " + logProductChanges.has({id:3}));
