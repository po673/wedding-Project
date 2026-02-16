let star = document.querySelectorAll(".star");
let text = document.querySelectorAll(".inner");
let short = document.querySelectorAll(".short")

function add(ind){
    // star.forEach((star)=>{
    //     star.classList.remove("active");
    // })
    star[ind].classList.toggle("active");
    if(star[ind].classList.contains("active")){
        text[ind].innerHTML  = "shortlisted";
    }
    else{
        text[ind].innerHTML = "shortlist"
    }
}

short.forEach((short,index)=>{
    short.addEventListener("click",()=>{
        add(index);
    })
})



let btns = document.querySelectorAll('.btnss');

let boxImage = document.querySelectorAll(".boxx-one");


btns.forEach((btns,index)=>{
   btns.addEventListener("click",()=>{

     boxImage.forEach((img)=>{
        img.style. transform = `translateX(${-index * 100}%)`;
    })

   })
})


// let vendorLeft = document.querySelector(".vendor-btn-left");
// let vendorRight = document.querySelector(".vendor-btn-right");
let vendorContainer = document.querySelector(".vendor-flex");
let roundBtn = document.querySelectorAll(".vendor-round");
let roundBtnLength = roundBtn.length;
let numberOfLength = 0;
let whyRight = document.getElementById("why-right");
let whyLeft = document.getElementById("why-left");

let vendorRountLeft = document.querySelector(".vendor-left");
let vendorRountRight = document.querySelector(".vendor-right");

// let loveRight = document.getElementById("love-right");
// let loveLeft = document.getElementById("love-left");


vendorRountLeft.addEventListener(("click"),()=>{
     vendorContainer.scrollBy({
        left:-1290,
        behavior:"smooth"
    });
    roundBtn.forEach((btn)=>[
        btn.classList.remove("active")
    ])
    numberOfLength--;
    if(numberOfLength < 0){
        numberOfLength = roundBtnLength -1;
    }
    roundBtn[numberOfLength].classList.add("active")
})
vendorRountRight.addEventListener(("click"),()=>{
     vendorContainer.scrollBy({
        left:1290,
        behavior:"smooth"
    });

    roundBtn.forEach((btn)=>[
        btn.classList.remove("active")
    ])
    numberOfLength++;
    if(numberOfLength > (roundBtnLength -1)){
        numberOfLength = 0;
    }
    roundBtn[numberOfLength].classList.add("active")

})

