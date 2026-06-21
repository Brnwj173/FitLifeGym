const chatWindow = document.getElementById('chat-window');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');

let currentStep = "pocetak";
let userName = "";

function toggleChat() {
    if (chatWindow.style.display === 'none' || chatWindow.style.display === '') {
        chatWindow.style.display = 'flex';
        setTimeout(() => chatInput.focus(), 100);
    } else {
        chatWindow.style.display = 'none';
    }
}

function handleKeyPress(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const text = chatInput.value.trim();
    if (text === '') return;

    addMessage(text, 'user-msg');
    chatInput.value = '';

    const typingIndicator = addTypingIndicator();

    setTimeout(() => {
        chatMessages.removeChild(typingIndicator);
        let botResponse = generisiNaprednijiOdgovor(text);
        addMessage(botResponse, 'bot-msg');
    }, 800 + Math.random() * 500);
}

function addMessage(text, className) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${className}`;
    msgDiv.innerHTML = text; 
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addTypingIndicator() {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message bot-msg typing`;
    msgDiv.innerHTML = '<i>kuca...</i>';
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return msgDiv;
}

function generisiNaprednijiOdgovor(upit) {
    upit = upit.toLowerCase();

    if (upit === 'odustani' || upit === 'prekini' || upit === 'nazad') {
        currentStep = "pocetak";
        return "Okej, poništili smo prethodni korak. Kako ti mogu pomoći sada? (Pitaj me za cene, lokaciju, probni trening ili trenere)";
    }

    if (currentStep === "zakazivanje_ime") {
        userName = upit.charAt(0).toUpperCase() + upit.slice(1);
        currentStep = "zakazivanje_cilj";
        return `Drago mi je, ${userName}! Koji je tvoj glavni cilj? (npr. 'mršavljenje', 'mišićna masa', 'kondicija')`;
    }

    if (currentStep === "zakazivanje_cilj") {
        currentStep = "zakazivanje_termin";
        return `Odlično, naš tim ti može pomoći oko toga! Kada bi želeo/la da dođeš na probni trening? (npr. 'sutra prepodne', 'sreda u 18h')`;
    }

    if (currentStep === "zakazivanje_termin") {
        currentStep = "pocetak";
        return `Fantastično, ${userName}! Zapisao sam tvoj termin: <b>${upit}</b>. Očekujemo te na prijemnici teretane. Vidimo se! 💪`;
    }

    if (upit.includes('probni') || upit.includes('zakažem') || upit.includes('zakazem') || upit.includes('prijava')) {
        currentStep = "zakazivanje_ime";
        return 'Sjajno! Da bismo zakazali besplatan probni trening, za početak mi reci <b>kako se zoveš?</b> (Ako želiš da odustaneš, samo napiši "prekini")';
    }
    
    if (upit.includes('cena') || upit.includes('članarina') || upit.includes('clanarina') || upit.includes('koliko kosta') || upit.includes('kosta')) {
        return `
            Evo našeg cenovnika: <br>
            🔹 <b>Dnevna:</b> 700 RSD<br>
            🔹 <b>Mesečna:</b> 3.500 RSD<br>
            🔹 <b>Godišnja:</b> 30.000 RSD<br><br>
            Da li želiš da zakažeš besplatan <b>probni trening</b> pre učlanjenja?
        `;
    } 
    
    else if (upit.includes('vreme') || upit.includes('radno') || upit.includes('kada radite')) {
        return 'Naša teretana radi <b>24/7</b> svakog dana u godini! Međutim, imaj na umu da su treneri i dežurno osoblje tu od 07h do 23h.';
    } 
    
    else if (upit.includes('lokacija') || upit.includes('gde ste') || upit.includes('adresa')) {
        return 'Nalazimo se u Fitnes Bulevaru broj 12, u centru Beograda. Imamo obezbeđen privatan parking. Da li ti treba link do Google Mapa?';
    }
    
    else if (upit.includes('trener') || upit.includes('personalni') || upit.includes('ishrana') || upit.includes('plan')) {
        return 'Imamo 5 sertifikovanih trenera koji pokrivaju sve: od kondicije do rehabilitacije. Paket od 12 termina sa trenerom je 15.000 RSD i uključuje besplatan plan ishrane. Želiš da ti dodelim trenera?';
    }
    
    else if (upit.includes('da') && (upit.includes('mapa') || upit.includes('link'))) {
         return 'Evo linka do lokacije: <a href="#" style="color:var(--primary-color)">Google Mape - Fit Life Gym</a> 🗺️';
    }

    else if (upit === 'ćao' || upit === 'cao' || upit === 'zdravo') {
        return 'Zdravo! Kako ti danas mogu pomoći? 🏋️‍♂️';
    }
    
    else if (upit.includes('hvala') || upit === 'ok' || upit === 'super') {
        return 'Nema na čemu! Tu sam ako ti zatreba još nešto. Prijatan dan! 😊';
    } 
    
    else {
        return 'Uh, taj izraz još uvek učim. 🤖 Možeš li da probaš da me pitaš nešto u vezi: <b>cena</b>, <b>radnog vremena</b>, <b>lokacije</b> ili da ukucaš <b>"probni trening"</b> da zakažeš dolazak?';
    }
}