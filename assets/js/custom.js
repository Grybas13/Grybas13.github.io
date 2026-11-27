// =====================================================
// KONTAKTŲ FORMA (11 LD)
// =====================================================

const forma = document.getElementById("kontaktuForma");

// Formos kodas vykdomas tik tame puslapyje, kuriame yra forma
if (forma) {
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
}


// =====================================================
// KOMPETENCIJŲ PAŽANGA (12 LD)
// =====================================================

// Pradiniai įgūdžiai: pavadinimas, būsena ir XP
const pradiniaiIgudziai = [
  { pavadinimas: "PLC programavimas", busena: "Planuojama", xp: 80 },
  { pavadinimas: "SCADA sistemos", busena: "Planuojama", xp: 60 },
  { pavadinimas: "EPLAN Electric P8", busena: "Mokomasi", xp: 50 },
  { pavadinimas: "MATLAB skaičiavimai", busena: "Mokomasi", xp: 40 },
  { pavadinimas: "Elektros instaliacijos montavimas", busena: "Atlikta", xp: 60 },
  { pavadinimas: "Elektros schemų skaitymas", busena: "Atlikta", xp: 50 },
  { pavadinimas: "AutoCAD Electrical", busena: "Atlikta", xp: 40 },
  { pavadinimas: "MS Excel", busena: "Atlikta", xp: 30 }
];

// Galimos būsenos ir jų stulpeliai lentoje
const busenos = [
  { pavadinimas: "Planuojama", stulpelis: "planuojamaSarasas", zyma: "P" },
  { pavadinimas: "Mokomasi", stulpelis: "mokomasiSarasas", zyma: "M" },
  { pavadinimas: "Atlikta", stulpelis: "atliktaSarasas", zyma: "A" }
];

// Lygių ir rangų lentelė
const lygiai = [
  { lygis: 1, nuo: 0, rangas: "Pradedantysis" },
  { lygis: 2, nuo: 50, rangas: "Praktikantas" },
  { lygis: 3, nuo: 150, rangas: "Specialistas" },
  { lygis: 4, nuo: 300, rangas: "Profesionalas" }
];

// Raktas, kuriuo duomenys saugomi naršyklės vietinėje saugykloje
const saugyklosRaktas = "kompetencijuBusenos";

// Dabartiniai įgūdžiai (užpildomi funkcijoje uzkrautiIgudzius)
let igudziai = [];


// 1. Duomenų užkrovimas: iš vietinės saugyklos arba pradiniai
function uzkrautiIgudzius() {
  let issaugotos = null;

  try {
    issaugotos = JSON.parse(localStorage.getItem(saugyklosRaktas));
  } catch (klaida) {
    issaugotos = null;
  }

  igudziai = pradiniaiIgudziai.map(function (igudis) {
    const kopija = { pavadinimas: igudis.pavadinimas, busena: igudis.busena, xp: igudis.xp };

    if (issaugotos && arTinkamaBusena(issaugotos[igudis.pavadinimas])) {
      kopija.busena = issaugotos[igudis.pavadinimas];
    }

    return kopija;
  });
}

function arTinkamaBusena(busena) {
  return busenos.some(function (b) {
    return b.pavadinimas === busena;
  });
}


// 2. Duomenų išsaugojimas vietinėje saugykloje
function issaugotiIgudzius() {
  const busenuSarasas = {};

  igudziai.forEach(function (igudis) {
    busenuSarasas[igudis.pavadinimas] = igudis.busena;
  });

  try {
    localStorage.setItem(saugyklosRaktas, JSON.stringify(busenuSarasas));
  } catch (klaida) {
    console.warn("Nepavyko išsaugoti būsenų:", klaida);
  }
}


// 3. Kortelių atvaizdavimas lentoje
function atvaizduotiKorteles() {
  busenos.forEach(function (busena) {
    const stulpelis = document.getElementById(busena.stulpelis);
    stulpelis.innerHTML = "";

    const stulpelioIgudziai = igudziai.filter(function (igudis) {
      return igudis.busena === busena.pavadinimas;
    });

    if (stulpelioIgudziai.length === 0) {
      const tuscia = document.createElement("p");
      tuscia.className = "tuscia-grandine";
      tuscia.textContent = "Įgūdžių nėra";
      stulpelis.appendChild(tuscia);
      return;
    }

    stulpelioIgudziai.forEach(function (igudis, eilesNumeris) {
      const zyma = busena.zyma + (eilesNumeris + 1);
      stulpelis.appendChild(sukurtiKortele(igudis, zyma));
    });
  });
}

function sukurtiKortele(igudis, zyma) {
  const kortele = document.createElement("article");
  kortele.className = "elementas";

  const zymosElementas = document.createElement("span");
  zymosElementas.className = "elementas-zyma";
  zymosElementas.textContent = zyma;

  const pavadinimas = document.createElement("h4");
  pavadinimas.textContent = igudis.pavadinimas;

  const duomenys = document.createElement("div");
  duomenys.className = "elementas-duomenys";

  const busenosZyma = document.createElement("label");
  busenosZyma.textContent = "Būsena: ";

  const pasirinkimas = document.createElement("select");
  pasirinkimas.className = "busenos-pasirinkimas";
  pasirinkimas.setAttribute("aria-label", "Įgūdžio „" + igudis.pavadinimas + "“ būsena");

  busenos.forEach(function (busena) {
    const parinktis = document.createElement("option");
    parinktis.value = busena.pavadinimas;
    parinktis.textContent = busena.pavadinimas;
    parinktis.selected = busena.pavadinimas === igudis.busena;
    pasirinkimas.appendChild(parinktis);
  });

  pasirinkimas.addEventListener("change", function () {
    pakeistiBusena(igudis, pasirinkimas.value);
  });

  busenosZyma.appendChild(pasirinkimas);

  const xp = document.createElement("span");
  xp.className = "elementas-xp";
  xp.textContent = "XP: " + igudis.xp;

  duomenys.appendChild(busenosZyma);
  duomenys.appendChild(xp);

  kortele.appendChild(zymosElementas);
  kortele.appendChild(pavadinimas);
  kortele.appendChild(duomenys);

  return kortele;
}


// 4. Būsenos keitimas
function pakeistiBusena(igudis, naujaBusena) {
  igudis.busena = naujaBusena;
  issaugotiIgudzius();
  atnaujintiModuli();
}


// 5. XP, lygio ir rango skaičiavimas
function skaiciuotiXp() {
  let suma = 0;

  igudziai.forEach(function (igudis) {
    if (igudis.busena === "Atlikta") {
      suma += igudis.xp;
    }
  });

  return suma;
}

function skaiciuotiGalimaXp() {
  let suma = 0;

  igudziai.forEach(function (igudis) {
    suma += igudis.xp;
  });

  return suma;
}

function rastiLygi(xp) {
  let dabartinis = lygiai[0];

  lygiai.forEach(function (lygis) {
    if (xp >= lygis.nuo) {
      dabartinis = lygis;
    }
  });

  return dabartinis;
}


// 6. XP, lygio, rango ir progreso juostos atnaujinimas
function atnaujintiProgresa() {
  const xp = skaiciuotiXp();
  const dabartinis = rastiLygi(xp);
  const kitas = lygiai.find(function (lygis) {
    return lygis.lygis === dabartinis.lygis + 1;
  });

  document.getElementById("bendrasXp").textContent = xp + " XP";
  document.getElementById("galimasXp").textContent = "iš " + skaiciuotiGalimaXp() + " galimų";
  document.getElementById("lygis").textContent = dabartinis.lygis;
  document.getElementById("rangas").textContent = dabartinis.rangas;

  let procentas;

  if (kitas) {
    procentas = Math.round(((xp - dabartinis.nuo) / (kitas.nuo - dabartinis.nuo)) * 100);
    document.getElementById("progresoPavadinimas").textContent = "Progresas iki " + kitas.lygis + " lygio";
    document.getElementById("progresoReiksme").textContent = xp + " / " + kitas.nuo + " XP · " + procentas + "%";
  } else {
    procentas = 100;
    document.getElementById("progresoPavadinimas").textContent = "Pasiektas aukščiausias lygis";
    document.getElementById("progresoReiksme").textContent = xp + " XP · 100%";
  }

  document.getElementById("xpUzpildas").style.width = procentas + "%";
  document.getElementById("xpJuosta").setAttribute("aria-valuenow", procentas);
}


// 7. Statistikos atnaujinimas
function atnaujintiStatistika() {
  const visi = igudziai.length;

  const atlikti = igudziai.filter(function (igudis) {
    return igudis.busena === "Atlikta";
  }).length;

  const procentas = visi === 0 ? 0 : Math.round((atlikti / visi) * 100);

  document.getElementById("igudziuSkaicius").textContent = visi;
  document.getElementById("atliktuSkaicius").textContent = atlikti;
  document.getElementById("atliktuProcentas").textContent = procentas + "%";
}


// 8. Viso modulio atnaujinimas po kiekvieno pakeitimo
function atnaujintiModuli() {
  atvaizduotiKorteles();
  atnaujintiProgresa();
  atnaujintiStatistika();
}


// Modulis paleidžiamas tik puslapyje, kuriame yra lenta
if (document.getElementById("planuojamaSarasas")) {
  uzkrautiIgudzius();
  atnaujintiModuli();
}
