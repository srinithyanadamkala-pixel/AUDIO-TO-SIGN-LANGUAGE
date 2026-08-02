const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const outputText = document.getElementById("output-text");
const statusText = document.getElementById("status");
const signOutput = document.getElementById("sign-language-output");

// ✅ Letter → Image Mapping
const signMap = {
    A: 'letters/a.jpg',
    B: 'letters/b.jpg',
    C: 'letters/c.jpg',
    D: 'letters/d.jpg',
    E: 'letters/e.jpg',
    F: 'letters/f.jpg',
    G: 'letters/g.jpg',
    H: 'letters/h.jpg',
    I: 'letters/i.jpg',
    J: 'letters/j.jpg',
    K: 'letters/k.jpg',
    L: 'letters/l.jpg',
    M: 'letters/m.jpg',
    N: 'letters/n.jpg',
    O: 'letters/o.jpg',
    P: 'letters/p.jpg',
    Q: 'letters/q.jpg',
    R: 'letters/r.jpg',
    S: 'letters/s.jpg',
    T: 'letters/t.jpg',
    U: 'letters/u.jpg',
    V: 'letters/v.jpg',
    W: 'letters/w.jpg',
    X: 'letters/x.jpg',
    Y: 'letters/y.jpg',
    Z: 'letters/z.jpg',
    
};

// ✅ Speech Recognition Setup
window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!window.SpeechRecognition) {
    alert("Speech Recognition not supported. Use Google Chrome.");
}

const recognition = new SpeechRecognition();
recognition.continuous = true;
recognition.interimResults = true;

// 🎤 Start Listening
startBtn.onclick = () => {
    recognition.start();
    statusText.textContent = "🎧 Listening...";
};

// ⛔ Stop Listening
stopBtn.onclick = () => {
    recognition.stop();
    statusText.textContent = "Stopped";
};

// 🧠 Convert Speech → Text
recognition.onresult = (event) => {
    let transcript = "";

    for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
    }

    outputText.textContent = transcript;

    showSigns(transcript);
};

// 🔁 Auto Restart
recognition.onend = () => {
    if (statusText.textContent === "🎧 Listening...") {
        recognition.start();
    }
};

// ✋ Show Sign Language Images
function showSigns(text) {
    signOutput.innerHTML = "";

    text.toUpperCase().split("").forEach(char => {

        if (char === " ") {
            const space = document.createElement("div");
            space.style.width = "15px";
            signOutput.appendChild(space);
            return;
        }

        if (signMap[char]) {
            const img = document.createElement("img");
            img.src = signMap[char];
            img.className = "sign-letter";
            img.alt = char;

            signOutput.appendChild(img);
        }
    });
}
