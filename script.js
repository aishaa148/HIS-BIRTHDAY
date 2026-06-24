let enteredCode = "";

/* SHOW PASSWORD HINT */

function showHint() {

    document.getElementById("hint").innerHTML =
        "🤎 Passcode: 1208";
}

/* ADD NUMBER */

function addDigit(number) {

    if (enteredCode.length < 4) {

        enteredCode += number;

        updateDisplay();
    }
}

/* DELETE NUMBER */

function deleteDigit() {

    enteredCode = enteredCode.slice(0, -1);

    updateDisplay();
}

/* UPDATE DISPLAY */

function updateDisplay() {

    if (enteredCode.length === 0) {

        document.getElementById("display").innerHTML =
            "----";

        return;
    }

    let hidden = "";

    for (let i = 0; i < enteredCode.length; i++) {

        hidden += "•";
    }

    document.getElementById("display").innerHTML =
        hidden;
}

/* UNLOCK */

function unlock() {

    if (enteredCode === "1208") {

        nextPage("specialPage");

        setTimeout(() => {

            nextPage("dayPage");

        }, 3500);

    } else {

        alert("Wrong Passcode 🤎");

        enteredCode = "";

        updateDisplay();
    }
}

/* PAGE SWITCHING */

function nextPage(pageId) {

    let pages =
        document.querySelectorAll(".page");

    pages.forEach(page => {

        page.classList.remove("active");
    });

    document
        .getElementById(pageId)
        .classList.add("active");
}

/* OPEN LETTER */

function openLetter() {

    let letter =
        document.getElementById("letterBox");

    letter.style.display = "block";

    letter.scrollIntoView({
        behavior: "smooth"
    });
}

/* CELEBRATION EFFECT */

function celebrate() {

    const emojis = [
        "🎈",
        "🎉",
        "✨",
        "🎊",
        "🤎",
        "💖",
        "🎂",
        "🧸"
    ];

    for (let i = 0; i < 60; i++) {

        let balloon =
            document.createElement("div");

        balloon.classList.add("balloon");

        balloon.innerHTML =
            emojis[Math.floor(
                Math.random() * emojis.length
            )];

        balloon.style.left =
            Math.random() * 100 + "vw";

        balloon.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        balloon.style.fontSize =
            (25 + Math.random() * 25) + "px";

        document.body.appendChild(balloon);

        setTimeout(() => {

            balloon.remove();

        }, 7000);
    }

    alert("🎉 Happy Birthday! 🎂🤎");
}

/* ENTER KEY SUPPORT */

document.addEventListener("keydown", function(event) {

    if (!isNaN(event.key)) {

        addDigit(event.key);
    }

    if (event.key === "Backspace") {

        deleteDigit();
    }

    if (event.key === "Enter") {

        unlock();
    }
});