// Global Variable
let globalCount = 0;


// Function that demonstrates local scope
function showLocalScope() {

    let localCount = 5; // Local variable

    console.log("Inside the function:");
    console.log("Local Count:", localCount);
}

showLocalScope();


// Function that modifies both variables
function updateCounts() {

    let localCount = 10;

    // Modify global variable
    globalCount++;

    // Modify local variable
    localCount++;

    console.log("Global Count:", globalCount);
    console.log("Local Count:", localCount);
}

updateCounts();
updateCounts();

console.log("Global Count outside function:", globalCount);


// Student Constructor Function
function Student(firstName, lastName, age, course) {

    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.course = course;
}


// Create Student Instances
let student1 = new Student("Rushin", "Presence", 20, "Web Development");

let student2 = new Student("John", "Smith", 22, "Python");

let student3 = new Student("Sarah", "Jones", 21, "JavaScript");


// Display Students
console.log(student1);
console.log(student2);
console.log(student3);


// Object Literal with Nested Properties
let person = {

    firstName: "Rushin",
    lastName: "Presence",

    address: {
        street: "123 Main Road",
        city: "Durban",
        country: "South Africa"
    },

    favourites: {
        colour: "Blue",
        food: "Pizza",
        car: "BMW M4"
    }
};


// Access Nested Properties
console.log(person.address.city);
console.log(person.favourites.car);