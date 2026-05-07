const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const outputText = document.getElementById("output-text");
const statusText = document.getElementById("status");
const signOutput = document.getElementById("sign-language-output");

// ✅ Letter → Image Mapping
const signMap = {
    A: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/a.jpg',
    B: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/b.jpg',
    C: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/c.jpg',
    D: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/d.jpg',
    E: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/e.jpg',
    F: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/f.jpg',
    G: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/g.jpg',
    H: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/h.jpg',
    I: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/i.jpg',
    J: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/j.jpg',
    K: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/k.jpg',
    L: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/l.jpg',
    M: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/m.jpg',
    N: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/n.jpg',
    O: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/o.jpg',
    P: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/p.jpg',
    Q: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/q.jpg',
    R: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/r.jpg',
    S: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/s.jpg',
    T: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/t.jpg',
    U: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/u.jpg',
    V: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/v.jpg',
    W: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/w.jpg',
    X: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/x.jpg',
    Y: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/y.jpg',
    Z: 'C:/Users/Srinidhi N/OneDrive/Desktop/AudiotoSignLanguageTranslator_images/letters/z.jpg',
    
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