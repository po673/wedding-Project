   alert("Your Register OPT 9847") 

// Convert image to Base64
function readImage(input, callback){
  if(input.files && input.files[0]){
    let reader = new FileReader();
    reader.onload = e => callback(e.target.result);
    reader.readAsDataURL(input.files[0]);
  } else callback("");
}

document.getElementById("marriageForm").addEventListener("submit", function(e){
  e.preventDefault();

  let brideImg = "";
  let groomImg = "";

  readImage(document.getElementById("bridePhoto"), function(bImg){
    brideImg = bImg;

    readImage(document.getElementById("groomPhoto"), function(gImg){
      groomImg = gImg;

      let html = `
        <strong>Registration ID:</strong> ${regId.value} <br>
        <strong>Date:</strong> ${regDate.value} <br>
        <strong>Place:</strong> ${place.value} <hr>

        <strong>Bride:</strong> ${brideName.value} <br>
        <strong>Groom:</strong> ${groomName.value} <br>
        <strong>Bride DOB:</strong> ${brideDob.value} <br>
        <strong>Groom DOB:</strong> ${groomDob.value} <br>
        <strong>Nationality:</strong> ${nationality.value} <br>
        <strong>Bride Occupation:</strong> ${brideOccupation.value} <br>
        <strong>Groom Occupation:</strong> ${groomOccupation.value} <hr>

        <strong>Phone:</strong> ${phone.value} <br>
        <strong>Email:</strong> ${email.value} <hr>

        <strong>Marriage Date:</strong> ${marriageDate.value} <br>
        <strong>Venue:</strong> ${venue.value} <br>
        <strong>Religion:</strong> ${religion.value} <br>
        <strong>Witness 1:</strong> ${witness1.value} <br>
        <strong>Witness 2:</strong> ${witness2.value} <br><hr>

        <strong>Bride Photo:</strong><br>
        ${brideImg ? `<img class="popup-img" src="${brideImg}">` : "Not uploaded"} <br><br>

        <strong>Groom Photo:</strong><br>
        ${groomImg ? `<img class="popup-img" src="${groomImg}">` : "Not uploaded"}
      `;

      document.getElementById("popupContent").innerHTML = html;
      document.getElementById("popupOverlay").style.display = "flex";
    });
  });
});

function closePopup(){
  document.getElementById("popupOverlay").style.display = "none";
  window.location.href = "../index.html"
}