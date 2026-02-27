
let geciciSayi = "";
let sayilarDizisi = [];

let sayi = document.querySelectorAll(".sayi");


let input = document.getElementById("input");


sayi.forEach(rakam => {
  rakam.addEventListener("click", () => {

    let inputDegeri = rakam.textContent;

    if (inputDegeri !== "Sil" && inputDegeri !== "=") {
      geciciSayi += inputDegeri;
      input.value = geciciSayi;
    }

  });
});


let islem = document.querySelectorAll(".islem");

islem.forEach(operatorBtn => {
  operatorBtn.addEventListener("click", () => {

    if (geciciSayi === "") return;

    sayilarDizisi.push(Number(geciciSayi));
    sayilarDizisi.push(operatorBtn.textContent);

    geciciSayi = "";

  });
});

let esittir = document.getElementById("esittir");

esittir.addEventListener("click", () => {
  if (geciciSayi !== "") {
    sayilarDizisi.push(Number(geciciSayi));
  }

  let sonuc = 0;

  if (sayilarDizisi.length === 3) {
    let sayi1 = sayilarDizisi[0];
    let operator = sayilarDizisi[1];
    let sayi2 = sayilarDizisi[2];


    if (operator === "+") {
      sonuc = sayi1 + sayi2;
    }
    else if (operator === "-") {
      sonuc = sayi1 - sayi2;
    }
    else if (operator === "x") {
      sonuc = sayi1 * sayi2;
    }
    else if (operator === "/") {
      sonuc = sayi1 / sayi2;
    }

    input.value = sonuc;

    sayilarDizisi = [];
    geciciSayi = sonuc.toString();

  }
})


let sil = document.getElementById("sil");

sil.addEventListener("click", () => {
  input.value = "";
  geciciSayi = "";
  sayilarDizisi = [];
})


