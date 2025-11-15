const username = document.querySelector(".username")
const password = document.querySelector(".password")
const error = document.querySelector(".error")
const button = document.querySelector("button")

username.addEventListener("input", () => error.style.display = "none")
password.addEventListener("input", () => error.style.display = "none")

button.addEventListener("click",(event)=>{
    event.preventDefault()
    if(!username.value || !password.value ){
        alert("יש למלא את השדות")
        return
    }
    const users = JSON.parse(localStorage.getItem("users")) 

    if (!users) {
        error.style.display = "block"
        return
    }
    const found = users.find(user => 
        user.username === username.value && user.password === password.value
    )
    if (found) {
        alert("שלום " + found.username + ", התחברת בהצלחה!")
        localStorage.setItem("activeUser", JSON.stringify(found)); 
        window.location.href = "../html/home.html" 
    } 
    else {
        error.style.display = "block"
    }
})

