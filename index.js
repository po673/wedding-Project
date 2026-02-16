
let heart = document.querySelectorAll(".fa-heart");

function gride(manual){
    heart[manual].classList.toggle("active");
}
heart.forEach((heart,index)=>{
    heart.addEventListener(("click"),()=>{
        gride(index)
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




// vendorRight.addEventListener("click",()=>{
//     roundBtn.forEach((btn)=>[
//         btn.classList.remove("active")
//     ])
//     numberOfLength++;
//     if(numberOfLength > (roundBtnLength -1)){
//         numberOfLength = 0;
//     }
//     roundBtn[numberOfLength].classList.add("active")

// })

// vendorLeft.addEventListener("click",()=>{
//     roundBtn.forEach((btn)=>[
//         btn.classList.remove("active")
//     ])
//     numberOfLength--;
//     if(numberOfLength < 0){
//         numberOfLength = roundBtnLength -1;
//     }
//     roundBtn[numberOfLength].classList.add("active")
// })

// vendorRight.addEventListener("click",()=>{
//     vendorContainer.scrollBy({
//         left:1330,
//         behavior:"smooth"
//     });

// });

// vendorLeft.addEventListener("click",()=>{
//     vendorContainer.scrollBy({
//         left:-1290,
//         behavior:"smooth"
//     });
// });

let whyContainer = document.getElementById("why");
whyRight.addEventListener("click",()=>{
     whyContainer.scrollBy({
        left:290,
        behavior:"smooth"
    });
})
whyLeft.addEventListener("click",()=>{
     whyContainer.scrollBy({
        left:-290,
        behavior:"smooth"
    });
})
// let loveBox = document.getElementById("love-box");
// loveRight.addEventListener("click",()=>{
//     loveBox.scrollBy({
//         left:1240,
//         behavior:"smooth"
//     });
// })
// loveLeft.addEventListener("click",()=>{
//     loveBox.scrollBy({
//         left:-1240,
//         behavior:"smooth"
//     });
// })


let loveBox = document.getElementById('love-box');
let leftBtn = document.getElementById('love-left');
let rightBtn = document.getElementById('love-right');

rightBtn.addEventListener('click', () => {
  loveBox.scrollBy({ left: 320, behavior: 'smooth' });
});

leftBtn.addEventListener('click', () => {
  loveBox.scrollBy({ left: -320, behavior: 'smooth' });
});





let insBtn = document.querySelectorAll('.inspiration-round');
let insCont = document.querySelectorAll(".rwo");

function insBox(manual){
    insBtn.forEach((btn)=>{
        btn.classList.remove("active");
    })
    insCont.forEach((cont)=>{
        cont.classList.remove("active");
    })
    insBtn[manual].classList.add("active");
    insCont[manual].classList.add("active");
}

insBtn.forEach((btn,index)=>{
    btn.addEventListener("click",()=>{
        insBox(index);
    })
})





let logBtn = document.querySelectorAll(".log");
let otpContainer = document.querySelectorAll(".otp");
function logSlide(manual){
    logBtn.forEach((btn)=>{
        btn.classList.remove("active");
    })
    otpContainer.forEach((btn)=>{
        btn.classList.remove("active");
    })
    logBtn[manual].classList.add("active");
    otpContainer[manual].classList.add("active");
}

logBtn.forEach((btn,index)=>{
    btn.addEventListener("click",()=>{
       logSlide(index);
    })
})


let login = document.querySelector(".login");
let optCross = document.querySelector("#otp-cross");
let loginPage = document.querySelector(".login-page");
login.addEventListener("click",()=>{
    loginPage.classList.add('active');
})
optCross.addEventListener("click",()=>{
    loginPage.classList.remove("active");
})




let RegisterBtn = document.querySelector("#register-btn");
RegisterBtn.addEventListener("click",()=>{

    let RegisterPage = document.querySelector("#register").value;

let email = "abc"

    if(RegisterPage.length > 3){
        window.location.href = "./register/register.html";
    }
    else{
        alert("required email")
    }
 
   
})



let vendorBtnLast = document.querySelector("#vendor-last");

vendorBtnLast.addEventListener("click",()=>{
    let input = document.querySelector("#citySelect");
let inputSel = input.options[input.selectedIndex].value;
console.log(inputSel);

    if(inputSel == "Chennai"){
        window.location.href = "./places/chennai.html"
    }
    else if(inputSel == "Manali"){
         window.location.href = "./places/Manali.html"

    }
     else if(inputSel == "Assam"){
         window.location.href = "./places/Assam.html"

    }
       else if(inputSel == "Goa"){
         window.location.href = "./places/Goa.html"

    }
       else if(inputSel == "Delhi"){
         window.location.href = "./places/Delhi.html"

    }
       else if(inputSel == "Kerala"){
         window.location.href = "./places/Kerala.html"

    }

})



