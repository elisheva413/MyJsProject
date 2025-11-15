const images=["../images/1.jpg","../images/2.jpg","../images/3.jpg","../images/4.jpg","../images/5.jpg","../images/6.jpg","../images/7.jpg","../images/8.jpg","../images/9.jpg","../images/10.jpg","../images/11.jpg","../images/12.jpg"]
const findPair= new Audio("../audio/pair.mp3")
const fail=new Audio("../audio/fail.mp3")
const music=new Audio("../audio/musicc.mp3")

const bestValue = document.querySelector(".bestValue")

const activeUser = JSON.parse(localStorage.getItem("activeUser"))
const users = JSON.parse(localStorage.getItem("users")) || []

if (activeUser) {
    const foundUser = users.find(user =>
        user.username === activeUser.username &&
        user.email === activeUser.email
    )
    if (foundUser && foundUser.bestScore !== null) {
        bestValue.textContent = `${foundUser.bestScore} 🏆`
    } else {
        bestValue.textContent = "--"
    }
}

let cards=[...images,...images]

const mix=(cards)=>{
    for(let i=cards.length-1;i>=0; i--){
        let tmp=cards[i]
        let j=Math.floor(Math.random()*(i+1))
        cards[i]=cards[j]
        cards[j]=tmp
    }
    return cards
}

const boxes=document.querySelectorAll(".box")
cards=mix(cards)
boxes.forEach((box,i)=>{
        const image = box.querySelector(".image")
        image.style.backgroundImage = `url(${cards[i]})`
    })

const time1=document.querySelector("time")
const button=document.querySelector("button")

let timer
let intervalID

button.addEventListener("click",()=>{

    canClick=true
    timer = 90 
    const time=document.querySelector(".time")
    const timeRuning=document.querySelector(".timeRuning")

    timeRuning.style.display="block"
    intervalID=setInterval(()=>{
        timeRuning.textContent=`${timer--}  ⌛ `
        if (timer === 0) {
            alert(`GAME-OVER`)
            canClick=false
            clearInterval(intervalID)
        }

    },1000)

      //music.play()
    cards=mix(cards)
    boxes.forEach((box,i)=>{
        const image = box.querySelector(".image")
        const cover = box.querySelector(".cover")
        image.style.backgroundImage = `url(${cards[i]})`
        image.style.display="none"
        cover.style.display="block"
    })
})


let canClick=false
let selectedCards =[]

boxes.forEach((box,i) => {
    const cover = box.querySelector(".cover")
    const image = box.querySelector(".image")
    cover.addEventListener("click", () => {

        if (!canClick)return

        selectedCards.push(i)
        cover.style.display="none"
        image.style.display="block"

        if (selectedCards.length === 2) {
            let [first, second] = selectedCards
            canClick=false
            if (cards[first] !== cards[second]){
                //fail.play()
                setTimeout(() => {
                    boxes[first].querySelector(".cover").style.display = "block"
                    boxes[first].querySelector(".image").style.display = "none"
                    boxes[second].querySelector(".cover").style.display = "block"
                    boxes[second].querySelector(".image").style.display = "none"
                    canClick=true
                    selectedCards = []
                }, 800)
            }
            else{
                findPair.play()
                canClick=true
                selectedCards = []
                if ([...document.querySelectorAll(".cover")].every(c => c.style.display === "none")) {
                    clearInterval(intervalID)
                    const timeRemainingAtWin = timer
                    const currentScore = 90 - timeRemainingAtWin

                    alert("ניצחת!")

                
                    const oldBestScore = activeUser.bestScore

              
                    const index = users.findIndex(user =>
                        user.username === activeUser.username &&
                        user.email === activeUser.email
                    );

                    if (index !== -1) { 
                        const user = users[index]
                     
                        if (user.bestScore === null || currentScore < user.bestScore) {
                            user.bestScore = currentScore
                            activeUser.bestScore = currentScore
                            users[index] = user
                            localStorage.setItem("users", JSON.stringify(users))
                            localStorage.setItem("activeUser", JSON.stringify(activeUser))

                            bestValue.textContent = `${currentScore} 🏆 `

                            if (oldBestScore === null || currentScore < oldBestScore) {
                                alert(`שיא חדש! סיימת את המשחק ב- ${currentScore} שניות! 🏆`);
                            }
                        }
                    }
                }
            }
        }
    })
})
