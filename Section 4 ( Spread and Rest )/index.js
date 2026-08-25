// 15. Copy an Object Using Spread -----------------

const user = {
    name: "Rahul",
    role: "developer"
};
const newUser = { ...user };
console.log("const newUser =", newUser);


// 16. Update an Object Using Spread--------------

const user1 = {
    name: "Rahul",
    role: "student"
}; 
const updatedUser = {
    ...user,
    role: "developer"
};
console.log(updatedUser);


// 17. Combine Two Arrays Using Spread --------------------

const frontend = ["HTML", "CSS", "JavaScript"]; 
const backend = ["Node.js", "Express"];

const fullStack = [...frontend,...backend];
console.log(fullStack);


// 18. Rest Parameters -------------------------

function showSkills(name,...skills){
    console.log("Name:",name);
    // console.log("Skills:",skills);
    console.log(`Skills: ${skills}`);
}
showSkills("Rahul", "HTML", "CSS", "JavaScript"); 