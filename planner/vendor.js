




// let btn = document.getElementById("btn");

// let showMore = document.querySelector(".makeup-hide");

// btn.addEventListener("click",()=>{
//     showMore.classList.add("active");
//     btn.style.display = "none";
// })


let btn = document.getElementById("btn");
let hidden = document.querySelectorAll(".hidden");

btn.addEventListener("click",()=>{
    hidden.forEach((box)=>{
      box.classList.add("active");
    // box[index].style.display = "block";

      btn.style.display = "none";
    })
})



// document.querySelector(".input").addEventListener("keyup",function(){

//     let value = Number(this.value);
//     let card = document.querySelectorAll(".card");

//     card.forEach((card)=>{
//         let text = Number(card.querySelector(".con-text .price").textContent);
//         if(text <= value || value ===0){
//             card.style.display = "block";
//         }
//         else{
//             card.style.display = "none";
//         }
//     })




// }) 

document.querySelector(".input").addEventListener("keyup", function () {

    let value = Number(this.value);
    let card = document.querySelectorAll(".card");

    card.forEach((cardItem) => {
        let text = Number(cardItem.querySelector(".price").innerHTML);

        if (text <= value || value ==0 ) {
            cardItem.style.display = "block";
        } else {
            cardItem.style.display = "none";
        }
    });

});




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


 

// document.querySelector(".input").addEventListener("keyup",function(){

//     let values = Number(this.value);
//     let card = document.querySelectorAll(".card");
//     card.forEach((card)=>{
//         let text = Number(card.querySelector(".con-text .price").textContent);

//         if(text <= values || values===0){
//             card.style.display = "block"
//         }
//         else{
//             card.style.display = "none";
//         }
//     })

// })

let view = document.querySelectorAll(".view");
let viewContact = document.querySelector(".contact-container");
let wrong = document.querySelector(".fa-xmark");
let OTP = document.getElementById("opt");


let contactBtn = document.querySelector(".contact-btn");

contactBtn.addEventListener("click",()=>{
    let number = Number(document.getElementById("number").value);
    let OTP = Number(document.getElementById("opt").value);
 
     if(number == 12345 && OTP == 1234){
       viewContact.classList.remove("active");
        alert("Registered your account with Bazzar");
         
    }

  
})

view.forEach((view)=>{
    view.addEventListener("click",()=>{
        viewContact.classList.add("active");
    })
})

wrong.addEventListener("click",()=>{
    viewContact.classList.remove("active");
})