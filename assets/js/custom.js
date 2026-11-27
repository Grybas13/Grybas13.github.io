// Formos elementai
const forma = document.getElementById("kontaktuForma");
const rezultatai = document.getElementById("rezultatai");
const siustiMygtukas = document.getElementById("siustiMygtukas");
const isvalytiMygtukas = document.getElementById("isvalytiMygtukas");
const telefonoLaukas = document.getElementById("telefonas");
const laukai = forma.querySelectorAll("input");
const slankikliai = forma.querySelectorAll('input[type="range"]');

// Tikrinimo taisyklės (reguliarieji reiškiniai)
const tikRaides = /^\p{L}+$/u;
const elPastoFormatas = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const telefonoFormatas = /^\+370 6\d{2} \d{5}$/;


// Slankiklių reikšmių rodymas
function atnaujintiSlankikliuReiksmes() {
  slankikliai.forEach(function (slankiklis) {
    document.getElementById(slankiklis.id + "Reiksme").textContent = slankiklis.value;
  });
}

slankikliai.forEach(function (slankiklis) {
  slankiklis.addEventListener("input", atnaujintiSlankikliuReiksmes);
});


// Telefono numerio formatavimas: +370 6xx xxxxx
telefonoLaukas.addEventListener("input", function () {
  let reiksme = telefonoLaukas.value;

  if (reiksme.startsWith("+370")) {
    reiksme = reiksme.slice(4);
  }

  const skaitmenys = reiksme.replace(/\D/g, "").slice(0, 8);

  let formatuotas = "";
  if (skaitmenys.length > 0) {
    formatuotas = "+370 " + skaitmenys.slice(0, 3);
  }
  if (skaitmenys.length > 3) {
    formatuotas += " " + skaitmenys.slice(3);
  }

  telefonoLaukas.value = formatuotas;
});


// Vieno lauko tikrinimas: grąžina klaidos tekstą arba tuščią tekstą
function rastiKlaida(laukas) {
  const reiksme = laukas.value.trim();

  if (reiksme === "") {
    return "Šis laukas privalomas";
  }

  if ((laukas.id === "vardas" || laukas.id === "pavarde") && !tikRaides.test(reiksme)) {
    return "Gali būti tik raidės";
  }

  if (laukas.id === "elPastas" && !elPastoFormatas.test(reiksme)) {
    return "Neteisingas el. pašto formatas (pvz. vardas@pastas.lt)";
  }

  if (laukas.id === "telefonas" && !telefonoFormatas.test(reiksme)) {
    return "Įveskite visą numerį: +370 6xx xxxxx";
  }

  if (laukas.type === "range") {
    const skaicius = Number(reiksme);
    if (skaicius < 1 || skaicius > 10) {
      return "Vertė turi būti nuo 1 iki 10";
    }
  }

  return "";
}


// Klaidos rodymas po lauku
function rodytiKlaida(laukas, klaida) {
  const klaidosElementas = document.getElementById(laukas.id + "Klaida");
  klaidosElementas.textContent = klaida;

  if (klaida === "") {
    laukas.classList.remove("klaidingas");
  } else {
    laukas.classList.add("klaidingas");
  }

  if (klaida === "" && laukas.type !== "range") {
    laukas.classList.add("teisingas");
  } else {
    laukas.classList.remove("teisingas");
  }
}


// Visos formos tikrinimas ir mygtuko „Siųsti“ būsena
function tikrintiForma() {
  let visiTeisingi = true;

  laukai.forEach(function (laukas) {
    const klaida = rastiKlaida(laukas);

    if (klaida !== "") {
      visiTeisingi = false;
    }

    if (laukas.dataset.paliestas === "taip") {
      rodytiKlaida(laukas, klaida);
    }
  });

  siustiMygtukas.disabled = !visiTeisingi;
  return visiTeisingi;
}

laukai.forEach(function (laukas) {
  laukas.addEventListener("input", function () {
    laukas.dataset.paliestas = "taip";
    tikrintiForma();
  });

  laukas.addEventListener("blur", function () {
    laukas.dataset.paliestas = "taip";
    tikrintiForma();
  });
});

tikrintiForma();


// Rezultatų eilutė po forma
function pridetiEilute(pavadinimas, reiksme) {
  const eilute = document.createElement("p");
  eilute.textContent = pavadinimas + ": " + reiksme;
  rezultatai.appendChild(eilute);
}


// Formos pateikimas
forma.addEventListener("submit", function (ivykis) {
  ivykis.preventDefault();

  laukai.forEach(function (laukas) {
    laukas.dataset.paliestas = "taip";
  });

  if (!tikrintiForma()) {
    return;
  }

  const duomenys = {
    vardas: document.getElementById("vardas").value.trim(),
    pavarde: document.getElementById("pavarde").value.trim(),
    elPastas: document.getElementById("elPastas").value.trim(),
    telefonas: document.getElementById("telefonas").value.trim(),
    adresas: document.getElementById("adresas").value.trim(),
    klausimas1: Number(document.getElementById("klausimas1").value),
    klausimas2: Number(document.getElementById("klausimas2").value),
    klausimas3: Number(document.getElementById("klausimas3").value)
  };

  console.log(duomenys);

  rezultatai.innerHTML = "";

  pridetiEilute("Vardas", duomenys.vardas);
  pridetiEilute("Pavardė", duomenys.pavarde);
  pridetiEilute("El. paštas", duomenys.elPastas);
  pridetiEilute("Tel. numeris", duomenys.telefonas);
  pridetiEilute("Adresas", duomenys.adresas);
  pridetiEilute("1 klausimas", duomenys.klausimas1);
  pridetiEilute("2 klausimas", duomenys.klausimas2);
  pridetiEilute("3 klausimas", duomenys.klausimas3);

  // Vidurkis
  const vidurkis = (duomenys.klausimas1 + duomenys.klausimas2 + duomenys.klausimas3) / 3;

  const vidurkioEilute = document.createElement("p");
  vidurkioEilute.className = "vidurkis";
  vidurkioEilute.textContent = duomenys.vardas + " " + duomenys.pavarde + ": " + vidurkis.toFixed(1);
  rezultatai.appendChild(vidurkioEilute);
});


// Mygtukas „Išvalyti“
isvalytiMygtukas.addEventListener("click", function () {
  forma.reset();
  atnaujintiSlankikliuReiksmes();

  laukai.forEach(function (laukas) {
    delete laukas.dataset.paliestas;
    rodytiKlaida(laukas, "");
    laukas.classList.remove("teisingas");
  });

  rezultatai.innerHTML = "";
  tikrintiForma();
});
