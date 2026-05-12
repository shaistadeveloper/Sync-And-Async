

// console.log("Task1")
// setTimeout(()=>{console.log("Task2 After 5 sec")},5000)
// console.log("Task3")

// function greetUser (name, callback){
//     console.log(`Hello,${name}`)
//     callback()
// }

// function aftergreet (name){
//     console.log("Welcome to our website")
// }
                                                 
// greetUser("Shaista",aftergreet)



//promise
//1-Reject
//2-Resolve(FulFil)
//3-Rejected(Not FulFil)

//Promise Class
//CREATE OBJECT

// let promiseobj = new Promise ((resolve,reject)=>{
//     // console.log("Hey i am a promise")
//     // resolve("Task Done")
//     reject("Try Again")
// }) 


let promiseobj = new Promise((resolve,reject)=>{
    let success = true
    setTimeout(() => {
        if (success){
            resolve("Promise is fullfil")
        }else{
            reject ("promise is not fulfil")
        }
    }, 2000);
})



