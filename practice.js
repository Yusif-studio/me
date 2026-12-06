const employee = {
    name: "Ali",
    salary: 5000,
    department: 2
};

console.log(employee.name)


if (employee.salary > 6000) {
    console.log("High salary")
} else{
    console.log("Avarage salary")
}


function greet(name){
    return "Hello"+ name
}

console.log(greet("Yusif"))


const users = ["Yusif", "Ali", "Rasul"]

for(const user of users){
    console.log(user)
}




const name1 = document.getElementById("name")




const name2 = document.getElementById("name")
const sal = document.getElementById("salary")
const add = document.getElementById("button")
const mess = document.getElementById("message")

let lib = []

add.addEventListener("click",function(){
    const salary = Number(sal.value)

    if (Number.isNaN(salary)) {
        mess.textContent = "Salary must be a number";
        return;
    }

    lib.push({name: name2.value, salary: Number(sal.value)});
    console.log(lib)
    mess.textContent = "Employee successfuly added."

    name2.value = "";
    sal.value = "";
})






