
let input = "";

document.querySelectorAll(".number, .calculation").forEach(function (buton) {
  buton.addEventListener("click", function () {
    butonaBas(this.dataset.value);
  })
})

document.getElementById("equals").addEventListener("click", function () {
  hesapla();
})

document.getElementById("delete").addEventListener("click", function () {
  sil();
})

function butonaBas(deger) {
  input += deger;
  ekranaYaz();
}

function hesapla() {
  input = String(eval(input));
  ekranaYaz();
}

function sil() {
  input = "";
  ekranaYaz();
}

function ekranaYaz() {
  document.getElementById("input").value = input;
}
































// let input = "";


// document.querySelectorAll(".number, .calculation").forEach(function (buton) {
//   buton.addEventListener("click", function () {
//     butonaBas(this.dataset.value);
//   })
// })

// document.querySelector(".delete").addEventListener("click", function(){
//   sil();
// })
// document.querySelector(".equals").addEventListener("click", function(){
//   hesapla();
// })

// function butonaBas(deger) {

//   input += deger;
//   document.getElementById("input").value = input;
// }

// function hesapla() {

//   input = String(eval(input));
//   document.getElementById("input").value = input;
// }

// function sil(){
//   input = "";
//   document.getElementById("input").value = "";
// }




