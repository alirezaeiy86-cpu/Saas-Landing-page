const hamburger=document.querySelector(".humburger");
const nav = document.querySelector(".nav");
hamburger.addEventListener("click",()=>{
    nav.classList.toggle("active");
    humburger.classList.toggle("open");
})
document.querySelectorAll(".nav a").forEach(link =>{
    link.addEventListener("click",()=>{
        nav.classList.remove("active");
        humburger.classList.remove("open")

    })
})