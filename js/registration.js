const username = document.querySelector(".username")
const email = document.querySelector(".email")
const password=document.querySelector(".password")
const chackPassword=document.querySelector(".CheckPassword")
const notTheSamePassword=document.querySelector(".notGood")
const weakPassword=document.querySelector(".StrongPassword")
const existAlready = document.querySelector(".existAlready") 
const button=document.querySelector("button")


let isValid = false
let strong=false
let exist=false

password.addEventListener("input", () => weakPassword.style.display = "none")

password.addEventListener("blur",()=>{
    if (password.value.length<6  || !IncludesCapital(password.value) ||!IncludesSmall(password.value) ||!IncludeDigit(password.value)){
        weakPassword.style.display="block"    
        strong=false    
    }
    else {
        strong=true
    }   
})

chackPassword.addEventListener("input", () => notTheSamePassword.style.display = "none")

button.addEventListener("click",(event)=>{

    event.preventDefault()

    const users=JSON.parse(localStorage.getItem("users")) || []

    const existUser = users.find(user => 
        user.username === username.value &&
        user.email === email.value &&
        user.password === password.value
    )
    
    if (existUser) {
        existAlready.style.display = "block"
        exist = true
        return
    }
    // else{
    //     exist=false
    //     existAlready.style.display = "none"
    // }

    if(!username.value || !email.value || !password.value || !chackPassword.value){
        alert("יש למלא את כל השדות")
        isValid=false
        return
    }

    if(strong && !exist){
        if (!check2Password()){
        notTheSamePassword.style.display="block"
        isValid = false
        return
        }
        else {
            notTheSamePassword.style.display="none"
            isValid=true
        }
    }
   

    if (isValid===true) {

        
        const user = {
            username: username.value,
            email: email.value,
            password: password.value,
            bestScore: null
        }
        let users = JSON.parse(localStorage.getItem("users")) || []
        users.push(user)
        localStorage.setItem("users", JSON.stringify(users))
        alert("ברוכים הבאים "+ username.value + " נרשמת בהצלחה!") 
        localStorage.setItem("activeUser", JSON.stringify(user))
        window.location.href = "../html/home.html"
 

    }     
})


const check2Password=()=>( password.value===chackPassword.value )


const IncludesCapital=password=>{
    for(let i=0; i<password.length; i++){
        if(password[i] >= "A" && password[i] <= "Z") 
            return true
    }
    return false 
}

const IncludesSmall=password=>{
      for(let i=0; i<password.length; i++){
        if(password[i] >= "a" && password[i] <= "z") 
            return true
    }
    return false 
}

const IncludeDigit=password=>{
      for(let i=0; i<password.length; i++){
        if(password[i] >= "0" && password[i] <= "9") 
            return true
    }
    return false 
}