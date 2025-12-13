// GLobal-Variables
var fileInput = document.getElementById("fileInput");
var inputName = document.getElementById("inputName");
var inputNumber = document.getElementById("inputNumber");
var inputEmail = document.getElementById("inputEmail");
var inputAddress = document.getElementById("inputAddress");
var inputGroup = document.getElementById("inputGroup");
var inputNotes = document.getElementById("inputNotes");
var searchInput = document.getElementById("searchInput");
var contactCards = document.getElementById("cards");
var changeTotal = document.getElementById("changeTotal");
var changeFav = document.getElementById("changeFav");
var changeEmr = document.getElementById("changeEmr");
var addCard = document.getElementById("addCard");
var placeholderCards = document.getElementById("placeholder-cards");
var btnAdd = document.getElementById("btnAdd");
var btnUpdate = document.getElementById("btnUpdate");
var saveBtn = document.getElementById("saveBtn");
var updateBtn = document.getElementById("updateBtn");
var isFav = document.getElementById("checkFav");
var isEmergency = document.getElementById("checkEmergency");
var addCardFav = document.getElementById("addCardFav");
var addCardEmr = document.getElementById("addCardEmr");
var contactaList = [];
var currentIndex = 0;

if (localStorage.getItem("contactContainer") !== null) {
  contactaList = JSON.parse(localStorage.getItem("contactContainer"));
  displayData();
  displayFavorites();
  displayEmergency();
}

function addUser() {
  fail();
  if (validationNmae() && validationNumber() && validationEmail()) {
    var contact = {
      image: fileInput.files[0]
        ? `images/${fileInput.files[0]?.name}`
        : "images/imgi_2_avatar-1-CwUcGkzI.jpg",
      name: inputName.value.trim(),
      number: inputNumber.value,
      email: inputEmail.value.trim(),
      address: inputAddress.value.trim(),
      group: inputGroup.value,
      notes: inputNotes.value.trim(),
      isFav: isFav.checked,
      isEmr: isEmergency.checked,
    };
    contactaList.push(contact);
    localStorage.setItem("contactContainer", JSON.stringify(contactaList));
    displayData();
    displayFavorites();
    displayEmergency();
    sucsess();
    clearInputs();
  }
}
function fail() {
  Swal.fire({
    icon: "error",
    title: "Oops...",
    text: "Please Input Your Data",
    footer: '<a href="#">Why do I have this issue?</a>',
  });
}
function sucsess() {
  Swal.fire({
    title: "Contact Added successfully",
    icon: "success",
    draggable: true,
  });
}
function displayData() {
  var totalCards = "";
  for (var i = 0; i < contactaList.length; i++) {
    totalCards += `
    <div class="col-4 contact-card card">
                  <div class="inner-card">
                    <div class="picture-details d-flex mb-3">
                      <img
                        src="${contactaList[i].image}"
                        class="me-2"
                        alt="${contactaList[i].name}"
                      />
                      <div class="about-user">
                        <strong>${contactaList[i].name}</strong>
                        <p class="text-secondary">
                          <i class="fa-solid fa-phone"></i>${contactaList[i].number}
                        </p>
                      </div>
                    </div>
                    <p class="icon-email">
                      <i class="fa-solid fa-envelope"></i> ${contactaList[i].email}
                    </p>
                    <p class="icon-address">
                      <i class="fa-solid fa-location-dot"></i> ${contactaList[i].address}
                    </p>
                    <span class="text-primary">${contactaList[i].group}</span>
                    <hr />
                    <div class="card-bottom d-flex justify-content-between">
                      <div class="links">
                        <a href="tel:${contactaList[i].number}"
                          ><i class="fa-solid fa-phone text-secondary"></i
                        ></a>
                        <a href="mailto:${contactaList[i].email}"
                          ><i class="fa-solid fa-envelope text-secondary"></i
                        ></a>
                      </div>
                      <div class="buttons">
                        <button class="me-2 text-secondary" onclick="addFav(${i})" type="button">
                          <i class="fa-solid fa-star"></i>
                        </button>
                        <button class="me-2 text-secondary" onclick="addEmr(${i})">
                          <i class="fa-solid fa-heart-pulse"></i>
                        </button>
                        <button class="me-2 text-secondary" onclick="setUpdateContact(${i})">
                          <i class="fa-solid fa-pen"></i>
                        </button>
                        <button class="me-2 text-secondary" onclick="deleteContact( ${i} )">
                          <i class="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
    `;
  }
  updatePlaceholder();
  contactCards.innerHTML = totalCards;
  updateTotal();
  updateFavCount();
  updateEmrCount();
}

function updateTotal() {
  changeTotal.innerHTML = `
  <div class="inner">
                  <p>TOTAL</p>
                  <strong>${contactaList.length}</strong>
                </div>
   `;
}

function clearInputs() {
  fileInput.value = null;
  inputName.value = null;
  inputEmail.value = null;
  inputNumber.value = null;
  inputAddress.value = null;
  inputNotes.value = null;
  inputGroup.value = null;

  isFav.checked = null;
  isEmr.checked = null;
}
function deleteContact(index) {
  contactaList.splice(index, 1);
  localStorage.setItem("contactContainer", JSON.stringify(contactaList));
  displayData();
  updateTotal();
  displayFavorites();
  displayEmergency();
}
function setUpdateContact(index) {
  currentIndex = index;
  inputName.value = contactaList[index].name;
  inputEmail.value = contactaList[index].email;
  inputNumber.value = contactaList[index].number;
  inputAddress.value = contactaList[index].address;
  inputNotes.value = contactaList[index].notes;
  inputGroup.value = contactaList[index].group;
  btnAdd.classList.add("d-none");
  btnUpdate.classList.remove("d-none");
  saveBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
}

function updateContact() {
  if (validationNmae() && validationNumber() && validationEmail()) {
    var contact = {
      image: fileInput.files[0]
        ? `images/${fileInput.files[0]?.name}`
        : "images/imgi_2_avatar-1-CwUcGkzI.jpg",
      name: inputName.value.trim(),
      number: inputNumber.value,
      email: inputEmail.value.trim(),
      address: inputAddress.value.trim(),
      group: inputGroup.value,
      notes: inputNotes.value.trim(),
      isFav: isFav.checked,
      isEmr: isEmergency.checked,
    };
    contactaList.splice(currentIndex, 1, contact);
    localStorage.setItem("contactContainer", JSON.stringify(contactaList));
    btnAdd.classList.remove("d-none");
    btnUpdate.classList.add("d-none");
    saveBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
    sucsessUpdate();
    displayData();
    displayFavorites();
    displayEmergency();
    clearInputs();
  }
}
function sucsessUpdate() {
  Swal.fire({
    title: "Contact Updated successfully",
    icon: "success",
    draggable: true,
  });
}
function updatePlaceholder() {
  if (contactaList.length === 0) {
    addCard.classList.add("d-none");
    placeholderCards.classList.remove("d-none");
  } else {
    addCard.classList.remove("d-none");
    placeholderCards.classList.add("d-none");
  }
}
function searchData() {
  var term = searchInput.value;
  var totalCards = "";
  for (let i = 0; i < contactaList.length; i++) {
    if (
      contactaList[i].name.toLowerCase().includes(term.toLowerCase()) ||
      contactaList[i].email.toLowerCase().includes(term.toLowerCase()) ||
      contactaList[i].number.includes(term)
    ) {
      totalCards += `
      <div class="col-4 contact-card card">
                  <div class="inner-card">
                    <div class="picture-details d-flex mb-3">
                      <img
                        src="${contactaList[i].image}"
                        class="me-2"
                        alt="${contactaList[i].name}"
                      />
                      <div class="about-user">
                        <strong>${contactaList[i].name}</strong>
                        <p class="text-secondary">
                          <i class="fa-solid fa-phone"></i>${contactaList[i].number}
                        </p>
                      </div>
                    </div>
                    <p class="icon-email">
                      <i class="fa-solid fa-envelope"></i> ${contactaList[i].email}
                    </p>
                    <p class="icon-address">
                      <i class="fa-solid fa-location-dot"></i> ${contactaList[i].address}
                    </p>
                    <span class="text-primary">${contactaList[i].group}</span>
                    <hr />
                    <div class="card-bottom d-flex justify-content-between">
                      <div class="links">
                        <a href="tel:${contactaList[i].number}"
                          ><i class="fa-solid fa-phone text-secondary"></i
                        ></a>
                        <a href="mailto:${contactaList[i].email}"
                          ><i class="fa-solid fa-envelope text-secondary"></i
                        ></a>
                      </div>
                      <div class="buttons">
                        <button class="me-2 text-secondary">
                          <i class="fa-solid fa-star"></i>
                        </button>
                        <button class="me-2 text-secondary">
                          <i class="fa-solid fa-heart-pulse"></i>
                        </button>
                        <button class="me-2 text-secondary" onclick="setUpdateContact(${i})">
                          <i class="fa-solid fa-pen"></i>
                        </button>
                        <button class="me-2 text-secondary" onclick="deleteContact( ${i} )">
                          <i class="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
      `;
    }
  }
  updatePlaceholder();
  contactCards.innerHTML = totalCards;
  updateTotal();
}

function validationNmae() {
  var regex = /^[A-Za-z][A-Za-z0-9 _-]{2,50}$/g;
  var text = inputName.value;
  var msgName = document.getElementById("msgName");
  if (regex.test(text)) {
    inputName.classList.remove("border-danger");
    msgName.classList.add("d-none");
    return true;
  } else {
    inputName.classList.add("border-danger");
    msgName.classList.remove("d-none");
    return false;
  }
}
function validationNumber() {
  var regex = /^\d{11}$/;
  var text = inputNumber.value;
  var msgNumber = document.getElementById("msgNumber");
  if (regex.test(text)) {
    inputNumber.classList.remove("border-danger");
    msgNumber.classList.add("d-none");
    return true;
  } else {
    inputNumber.classList.add("border-danger");
    msgNumber.classList.remove("d-none");
    return false;
  }
}
function validationEmail() {
  var regex = /^\w{1,}@\w{1,}\.[A-Za-z]{2,10}$/;
  var text = inputEmail.value;
  var msgEmail = document.getElementById("msgEmail");
  if (regex.test(text)) {
    inputEmail.classList.remove("border-danger");
    msgEmail.classList.add("d-none");
    return true;
  } else {
    inputEmail.classList.add("border-danger");
    msgEmail.classList.remove("d-none");
    return false;
  }
}
// function validationAddress() {
//   var regex = /^\w{2,50 _-}$/;
//   var text = inputAddress.value;
//   if (regex.test(text)) {
//     inputAddress.classList.remove("border-danger");
//     return true;
//   } else {
//     inputAddress.classList.add("border-danger");
//     return false;
//   }
// }
// function validationNotes() {
//   var regex = /^\w{2,150}$/;
//   var text = inputNotes.value;
//   if (regex.test(text)) {
//     inputNotes.classList.remove("border-danger");
//     return true;
//   } else {
//     inputNotes.classList.add("border-danger");
//     return false;
//   }
// }

function addFav(index) {
  if (contactaList[index].isFav === true) {
    contactaList[index].isFav = false;
  } else {
    contactaList[index].isFav = true;
  }
  localStorage.setItem("contactContainer", JSON.stringify(contactaList));
  displayFavorites();
  displayData();
  updateFavCount();
}
function displayFavorites() {
  var cartoona = "";
  for (let i = 0; i < contactaList.length; i++) {
    if (contactaList[i].isFav === true) {
      cartoona += `
       <div class="item d-flex justify-content-between px-4 mt-2">
                    <div class="picture">
                      <img
                        src="${contactaList[i].image}"
                        class="mt-2"
                       alt="${contactaList[i].name}"
                      />
                    </div>
                    <div class="fav-user-about">
                      <strong>${contactaList[i].name}</strong>
                      <p class="text-secondary">${contactaList[i].number}</p>
                    </div>
                    <div class="icon-phone mt-2">
                      <i class="fa-solid fa-phone"></i>
                    </div>
                  </div>
    `;
    }
  }
  addCardFav.classList.remove("d-none");
  addCardFav.innerHTML = cartoona;
}
function addEmr(index) {
  if (contactaList[index].isEmr === true) {
    contactaList[index].isEmr = false;
  } else {
    contactaList[index].isEmr = true;
  }
  localStorage.setItem("contactContainer", JSON.stringify(contactaList));
  displayEmergency();
  displayData();
  updateEmrCount();
}
function displayEmergency() {
  var cartoonaTwo = "";
  for (let i = 0; i < contactaList.length; i++) {
    if (contactaList[i].isEmr === true) {
      cartoonaTwo += `
       <div class="item d-flex justify-content-between px-4 mt-2">
                    <div class="picture">
                      <img
                        src="${contactaList[i].image}"
                        class="mt-2"
                       alt="${contactaList[i].name}"
                      />
                    </div>
                    <div class="fav-user-about">
                      <strong>${contactaList[i].name}</strong>
                      <p class="text-secondary">${contactaList[i].number}</p>
                    </div>
                    <div class="icon-phone mt-2">
                      <i class="fa-solid fa-phone"></i>
                    </div>
                </div>

    `;
    }
  }
  addCardEmr.classList.remove("d-none");
  addCardEmr.innerHTML = cartoonaTwo;
}
function updateFavCount() {
  var indexFav = 0;
  for (var i = 0; i < contactaList.length; i++) {
    if (contactaList[i].isFav === true) {
      indexFav++;
    }
  }
  changeFav.innerHTML = indexFav;
}
function updateEmrCount() {
  var indexEmr = 0;
  for (var i = 0; i < contactaList.length; i++) {
    if (contactaList[i].isEmr === true) {
      indexEmr++;
    }
  }
  changeEmr.innerHTML = indexEmr;
}
