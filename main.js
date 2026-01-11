let ecran = document.getElementById('ecran');
let calcul = '';

function ajouter(valeur) {
    if (calcul === '0' && valeur !== '.') {
        calcul = valeur;
    } else {
        calcul += valeur;
    }
    ecran.textContent = calcul;
}

function effacer() {
    calcul = '0';
    ecran.textContent = calcul;
}

function addition() {
    calcul += '+';
    ecran.textContent = calcul;
}

function soustraction() {
    calcul += '-';
    ecran.textContent = calcul;
}

function multiplication() {
    calcul += '*';
    ecran.textContent = calcul;
}

function division() {
    calcul += '/';
    ecran.textContent = calcul;
}

function calculer() {
    try {
        calcul = eval(calcul);
        ecran.textContent = calcul;
        calcul = calcul.toString();
    } catch (e) {
        ecran.textContent = 'Erreur';
        calcul = '0';
    }
}
