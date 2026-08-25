// 11. Object Destructuring---------------------

const user = {
    Name: "Rahul",
    email: "rahul@example.com",
    role: "developer"
};
const { Name, email } = user;
console.log(Name);
console.log(email);


// 12. Destructuring with Renaming--------------------

const product = {
    name: "Laptop",
    price: 50000
};
const { name: productName } = product;
console.log(`productName = ${productName}`);


// 13. Create an Object Using Shorthand Properties --------------

const NAME = "Rahul";
const EMAIL = "rahul@example.com";
const ROLE = "developer";

const User = {
    NAME,
    EMAIL,
    ROLE
};
console.log(User);


// 14. Destructure Function Parameters-------------------

function displayUser({ name1, email1 }) {
    console.log(name1);
    console.log(email1);
};
displayUser({
    name1: "Rahul",
    email1: "rahul@example.com"
});

