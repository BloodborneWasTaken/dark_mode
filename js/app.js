

const userName = document.getElementsByTagName("h1")[0]

const userFullName = prompt("what is your name?")

userName.innerText = "hello " + userFullName

const userAge = document.getElementsByTagName("h2")[0]

const age = prompt("how old are you?")

userAge.innerText = "oh, you are " + age + " years old"

const userFeeling = document.getElementsByTagName("h2")[1]

const feeling = confirm("how are you?")

if( feeling == true){
    userFeeling.innerText = "Im so happy because you feel good and i wish you always feel good."
}
else{
    userFeeling.innerText = "oh, sorry i wish you get better."
}


const dark = confirm("do you like dark mode?")

if(dark == true){
    document.body.classList.add("dark")
}
else{
   document.body.classList.add("light") 
}