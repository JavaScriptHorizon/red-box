document.addEventListener("DOMContentLoaded", (e) => {
    const document = e.target
    const html = document.documentElement;
    const layout = document.getElementById("layout");
    const mouse = document.getElementById("mouse");
    const scoreel_new = document.getElementById("score-new");
    const scoreel_old = document.getElementById("score-old");
    const audio = document.getElementById("audio")
    audio.play();
    scoreel_old.innerText = localStorage.getItem("score") || 0;


    let play = false;
    let score = 0;
    let timer = 1; // seconds

    document.addEventListener("mousemove", e => {
        const { clientX, clientY } = e;
        html.style.setProperty("--x", clientX);
        html.style.setProperty("--y", clientY);
        play = true;
    });

    document.addEventListener("mouseleave", e => {
        play = false;
    });

    window.addEventListener("keydown", e => {
        if (e.key === " ") {
            play = false;
        }
    });

    function AddBox() {
        if (!play) return;

        for (let i = 0; i < (Math.floor(Math.random() * 3 + 1)); i++) {
            const box = document.createElement("div");
            box.classList.add("box");
            box.style.setProperty("--random", Math.random() * (i + 1) + 0.2);
            layout.appendChild(box);
            score += 10
            scoreel_new.innerText = score;
            box.setAttribute(["data-live", "data-nolive"][Math.random() > 0.5 ? 0 : 1], "true");


            const clearmove = setInterval(() => {
                const cm = mouse.getBoundingClientRect();
                const cb = box.getBoundingClientRect();

                if (!(cm.right < cb.left ||
                    cm.left > cb.right ||
                    cm.bottom < cb.top ||
                    cm.top > cb.bottom) && box.hasAttribute("data-live")) {
                    box.style.animationPlayState = "paused";
                    box.style.transition = "all 0.2s ease";
                    box.style.transform = "scale(0)";
                    clearInterval(clearmove);
                    score -= 40;
                    scoreel_new.innerText = score;
                    const oldscore = Number(localStorage.getItem("score"));
                    if (score > oldscore) {
                        localStorage.setItem("score", score);
                    }
                } else if (!(cm.right < cb.left ||
                    cm.left > cb.right ||
                    cm.bottom < cb.top ||
                    cm.top > cb.bottom) && box.hasAttribute("data-nolive")) {
                    box.style.animationPlayState = "paused";
                    box.style.transition = "all 0.2s ease";
                    box.style.transform = "scale(0)";
                    clearInterval(clearmove);
                    score += 20;
                    scoreel_new.innerText = score;
                }
            });

            box.addEventListener("animationend", () => {
                clearInterval(clearmove);
                box.remove();
            });
        }
    }

    setInterval(AddBox, timer * 1000);
    console.log(e);

});
