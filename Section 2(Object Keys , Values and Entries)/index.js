// 7. Get Object Keys -------------------

const user = {
    name: "Rahul",
    email: "rahul@example.com",
    role: "developer"
};
console.log(Object.keys(user));


// 8. Get Object Values --------------

const product = {
    name: "Laptop",
    price: 50000,
    category: "Electronics"
};
console.log(Object.values(product));


// 9. Get Object Entries ------------------

const settings = {
    theme: "dark",
    language: "English",
    notifications: true
};

console.log(Object.entries(settings));


// 10. Display Object Entries ------------------

const user1 = {
    name: "Rahul",
    email: "rahul@example.com"
}; 
Object.entries(user1).forEach(([keys,value]) => {
    console.log(`${keys} : ${value}`)
});

