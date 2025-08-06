const bar1= document.getElementById("bar1");
const close=document.getElementById("close");
const navbar=document.getElementById("navbar");

if(bar1){
    bar1.addEventListener("click",() => {
       
        navbar.classList.add("active");
        
    })
} 

if(close){
    close.addEventListener('click', () =>{
        navbar.classList.remove ('active');
    })
}
