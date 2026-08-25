// 1. Create a User Object----------

let user = {
    name : "Gagan" ,
    email : "gagan@gmail.com" ,
    role : "developer"
}
console.log(user);


// 2. Access Object Properties Using Dot Notation--------

let product ={
    name : "Laptop",
    price : 50000,
    category : "Electronics" 
};
console.log(product.name);
console.log(product.price);


// 3. Access Object Properties Using Bracket Notation----------

let User = {
    name : "Deep",
    email : "deep@exapmple.com"
};
console.log(User["email"]);


// 4. Dynamic Property Access------------------

let property = {
    name : "Noor",
    email : "noor@exapmle.com"
};
let key = "name";
console.log(property[key]);


// 5. Update an Object Property ------------

let user1 = {
    name : "Aman",
    role : "Student"
};
user1.role = "Developer";
console.log(user1);


// 6. Add a New Property ----------------

let profile = {
    name: "Rahul", 
    email: "rahul@example.com"
};
profile.isLoggedIn = true;
console.log(profile);


