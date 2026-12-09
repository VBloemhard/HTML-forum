function verstuurFormulier() {
    let mijn_email = document.getElementsByName('mijn_email')[0].value;
    let voornaam = document.getElementsByName('voornaam')[0].value;
    let achternaam = document.getElementsByName('achternaam')[0].value;
    let email = document.getElementsByName('email')[0].value;
    let bericht = document.getElementsByName('bericht')[0].value;
    let klas = document.getElementsByName('klas')[0].value;
    const subject = `Bericht van ${voornaam} ${achternaam} \nEmail: ${email}`;
    const body = `Bericht: ${bericht}\n\nVan: ${voornaam} ${achternaam}\nEmail: ${email}\nKlas: ${klas}`;
        
    // alert(body);

    window.location.href = `mailto:${mijn_email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

}

function DarkMode(){
    var element = document.body;
    element.classList.toggle("DarkMode");
}