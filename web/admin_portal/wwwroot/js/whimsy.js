// LoyalMan "Midnight Makan Circus" — shared effects for both web portals.
// The same file lives in web/user_portal and web/admin_portal, so change both copies together.
// Loaded in <head> on purpose: the page-wipe listener must exist before the first paint.

(function () {
    const SPICE_KEY = "loyalman_spice";
    const SPICE_NAMES = ["Kurang pedas", "Pedas", "Extra pedas"];
    const CRUMB_COLORS = ["#d4146a", "#ffc21a", "#35cbbb", "#ff5a36", "#9bdc5a", "#fffaf0"];
    const INK = "#2a0f26";

    let crumbs = [];
    let canvas = null;

    applySpice(readSpice());

    // Reads the saved spice level (0-2). Devices set to "reduce motion" start calm.
    function readSpice() {
        const saved = localStorage.getItem(SPICE_KEY);
        if (saved === "0" || saved === "1" || saved === "2") {
            return Number(saved);
        }
        return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 2;
    }

    // Puts the spice level on <html data-spice="..."> so the CSS knows how much to move.
    function applySpice(level) {
        document.documentElement.dataset.spice = String(level);
    }

    // Returns the current spice level as a number.
    function spice() {
        return Number(document.documentElement.dataset.spice);
    }

    // Builds a scalloped flower polygon around (x, y); used as the shape of the page wipe.
    function flower(x, y, radius, turn) {
        const points = [];
        for (let i = 0; i < 80; i++) {
            const angle = (i / 80) * Math.PI * 2;
            const petal = radius * (0.86 + 0.14 * Math.abs(Math.cos(angle * 5)));
            const px = x + petal * Math.cos(angle + turn);
            const py = y + petal * Math.sin(angle + turn);
            points.push(px.toFixed(1) + "px " + py.toFixed(1) + "px");
        }
        return "polygon(" + points.join(",") + ")";
    }

    // Remember where the user clicked so the next page can bloom from that exact spot.
    document.addEventListener("click", function (event) {
        const box = event.target.getBoundingClientRect ? event.target.getBoundingClientRect() : { left: 0, top: 0 };
        const x = event.clientX || box.left;
        const y = event.clientY || box.top;
        sessionStorage.setItem("lm_bloom", JSON.stringify({ x: x, y: y }));
    }, true);

    // Bloom the new page open as a spinning flower (browsers without view transitions just navigate).
    window.addEventListener("pagereveal", function (event) {
        const transition = event.viewTransition;
        if (!transition) {
            return;
        }
        if (spice() === 0) {
            transition.ready.catch(function () { /* We are skipping it on purpose. */ });
            transition.skipTransition();
            return;
        }

        const saved = JSON.parse(sessionStorage.getItem("lm_bloom") || "null");
        const x = saved ? saved.x : window.innerWidth / 2;
        const y = saved ? saved.y : window.innerHeight / 2;
        const reach = Math.hypot(window.innerWidth, window.innerHeight) * 1.2;

        transition.ready.then(function () {
            document.documentElement.animate(
                { clipPath: [flower(x, y, 0, -1.6), flower(x, y, reach, 0)] },
                { duration: 750, easing: "cubic-bezier(0.6, 0, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
            );
            document.documentElement.animate(
                { transform: ["none", "scale(0.88) rotate(-3deg)"] },
                { duration: 750, easing: "ease-in", fill: "both", pseudoElement: "::view-transition-old(root)" }
            );
        }).catch(function () { /* The browser skipped the transition, so there is nothing to animate. */ });
    });

    // Throws a burst of paper flowers, coins and chillies from (x, y).
    function throwCrumbs(x, y, amount, power) {
        if (spice() === 0) {
            return;
        }
        for (let i = 0; i < amount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = power * (0.35 + Math.random() * 0.65);
            crumbs.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - power * 0.6,
                size: 6 + Math.random() * 9,
                angle: angle,
                spin: (Math.random() - 0.5) * 0.4,
                color: CRUMB_COLORS[i % CRUMB_COLORS.length],
                shape: i % 3,
                life: 1
            });
        }
        if (!canvas) {
            canvas = document.createElement("canvas");
            canvas.className = "lm-confetti";
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            canvas.setAttribute("aria-hidden", "true");
            document.body.appendChild(canvas);
            requestAnimationFrame(drawCrumbs);
        }
    }

    // Moves and paints every crumb once per frame, then removes the canvas when none are left.
    function drawCrumbs() {
        const pen = canvas.getContext("2d");
        pen.clearRect(0, 0, canvas.width, canvas.height);

        for (const crumb of crumbs) {
            crumb.vy += 0.42;
            crumb.vx *= 0.985;
            crumb.x += crumb.vx;
            crumb.y += crumb.vy;
            crumb.angle += crumb.spin;
            crumb.life -= 0.009;
            paintCrumb(pen, crumb);
        }
        crumbs = crumbs.filter(function (crumb) {
            return crumb.life > 0 && crumb.y < canvas.height + 40;
        });

        if (crumbs.length > 0) {
            requestAnimationFrame(drawCrumbs);
        } else {
            canvas.remove();
            canvas = null;
        }
    }

    // Paints one crumb: shape 0 is a flower, 1 is a coin, 2 is a paper strip.
    function paintCrumb(pen, crumb) {
        pen.save();
        pen.translate(crumb.x, crumb.y);
        pen.rotate(crumb.angle);
        pen.fillStyle = crumb.color;
        pen.strokeStyle = INK;
        pen.lineWidth = 2;
        pen.beginPath();
        if (crumb.shape === 0) {
            for (let i = 0; i <= 30; i++) {
                const a = (i / 30) * Math.PI * 2;
                const r = crumb.size * (0.6 + 0.4 * Math.abs(Math.cos(a * 2.5)));
                pen.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
        } else if (crumb.shape === 1) {
            pen.ellipse(0, 0, crumb.size * 0.7, crumb.size * 0.7 * Math.abs(Math.cos(crumb.angle)) + 1, 0, 0, Math.PI * 2);
        } else {
            pen.rect(-crumb.size * 0.8, -3, crumb.size * 1.6, 6);
        }
        pen.closePath();
        pen.fill();
        pen.stroke();
        pen.restore();
    }

    // Throws the big "something good happened" party from three spots.
    function party() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        throwCrumbs(w * 0.5, h * 0.35, 70, 17);
        throwCrumbs(w * 0.1, h * 0.7, 45, 19);
        throwCrumbs(w * 0.9, h * 0.7, 45, 19);
    }

    // Changes the imp's face; "ms" switches it back to its normal smirk afterwards.
    function setMood(imp, mood, ms) {
        if (!imp) {
            return;
        }
        imp.dataset.mood = mood;
        clearTimeout(imp.moodTimer);
        if (ms) {
            imp.moodTimer = setTimeout(function () { imp.dataset.mood = "idle"; }, ms);
        }
    }

    // Points every imp's pupils at a spot on the screen.
    function lookAt(x, y) {
        for (const imp of document.querySelectorAll(".lm-imp")) {
            const box = imp.getBoundingClientRect();
            const dx = x - (box.left + box.width / 2);
            const dy = y - (box.top + box.height / 2);
            const distance = Math.hypot(dx, dy) || 1;
            const pull = Math.min(1, distance / 160);
            imp.style.setProperty("--px", ((dx / distance) * 8 * pull).toFixed(1));
            imp.style.setProperty("--py", ((dy / distance) * 9 * pull).toFixed(1));
        }
    }

    // Makes the imps watch the pointer, read along while you type, and react to password fields.
    function initImps() {
        document.addEventListener("pointermove", function (event) { lookAt(event.clientX, event.clientY); });

        document.addEventListener("input", function (event) {
            const box = event.target.getBoundingClientRect();
            const typed = String(event.target.value || "").length * 8;
            lookAt(box.left + Math.min(typed, box.width), box.top + box.height / 2);
        });

        const imp = document.querySelector(".lm-imp[data-lm-host]");
        for (const field of document.querySelectorAll("input[type='password']")) {
            field.addEventListener("focus", function () { setMood(imp, "shy"); });
            field.addEventListener("blur", function () { setMood(imp, "idle"); });
        }

        // Poke an imp and it cackles.
        for (const poked of document.querySelectorAll(".lm-imp")) {
            poked.addEventListener("click", function () {
                const box = poked.getBoundingClientRect();
                setMood(poked, "laugh", 1100);
                throwCrumbs(box.left + box.width / 2, box.top + box.height / 2, 26, 12);
            });
        }
    }

    // Turns a number such as "1,248" into rolling odometer reels. Screen readers still get the plain number.
    function initReels() {
        for (const target of document.querySelectorAll("[data-lm-reels]")) {
            const text = target.textContent.trim();
            const reels = document.createElement("span");
            reels.className = "lm-reels";
            reels.setAttribute("aria-hidden", "true");

            for (const character of text) {
                const reel = document.createElement("span");
                reel.className = "lm-reel";
                if (character >= "0" && character <= "9") {
                    const strip = document.createElement("span");
                    strip.className = "lm-reel-strip";
                    for (let digit = 0; digit <= 9; digit++) {
                        const cell = document.createElement("span");
                        cell.textContent = String(digit);
                        strip.appendChild(cell);
                    }
                    reel.appendChild(strip);
                    setTimeout(function () {
                        strip.style.transform = "translateY(-" + Number(character) * 10 + "%)";
                    }, 350);
                } else {
                    reel.textContent = character;
                }
                reels.appendChild(reel);
            }

            const spoken = document.createElement("span");
            spoken.className = "visually-hidden";
            spoken.textContent = text;
            target.replaceChildren(spoken, reels);
        }
    }

    // Splits a title into letters so each one can drop in and hop on its own.
    function initDancingTitles() {
        for (const title of document.querySelectorAll("[data-lm-dance]")) {
            const text = title.textContent.trim();
            title.setAttribute("aria-label", text);
            title.textContent = "";

            let index = 0;
            for (const word of text.split(" ")) {
                const wordBox = document.createElement("span");
                wordBox.className = "lm-dance";
                wordBox.setAttribute("aria-hidden", "true");
                for (const letter of word) {
                    const letterBox = document.createElement("span");
                    letterBox.style.setProperty("--i", String(index++));
                    letterBox.textContent = letter;
                    wordBox.appendChild(letterBox);
                }
                title.append(wordBox, " ");
            }
        }
    }

    // Cycles calm -> spicy -> extra spicy whenever a spice dial is pressed.
    function initSpiceDials() {
        const dials = document.querySelectorAll("[data-lm-spice]");

        // Writes the current level's name on every dial.
        function label() {
            for (const dial of dials) {
                dial.querySelector("[data-lm-spice-label]").textContent = SPICE_NAMES[spice()];
            }
        }

        for (const dial of dials) {
            dial.addEventListener("click", function () {
                const next = (spice() + 1) % 3;
                localStorage.setItem(SPICE_KEY, String(next));
                applySpice(next);
                label();
                if (next === 2) {
                    party();
                }
            });
        }
        label();
    }

    // Tilts cards in 3D towards the mouse (mouse only, so touch scrolling stays smooth).
    function initTilt() {
        for (const card of document.querySelectorAll("[data-lm-tilt]")) {
            card.addEventListener("pointermove", function (event) {
                if (event.pointerType !== "mouse" || spice() === 0) {
                    return;
                }
                const box = card.getBoundingClientRect();
                const tiltX = ((event.clientY - box.top) / box.height - 0.5) * -14;
                const tiltY = ((event.clientX - box.left) / box.width - 0.5) * 14;
                card.style.transform = "perspective(700px) rotateX(" + tiltX + "deg) rotateY(" + tiltY + "deg) scale(1.03)";
            });
            card.addEventListener("pointerleave", function () { card.style.transform = ""; });
        }
    }

    // Reacts to the feedback banners: a party for success, a cackle for an error.
    function reactToBanners() {
        const host = document.querySelector(".lm-imp[data-lm-host]");
        if (document.querySelector(".lm-alert-danger, .input-validation-error")) {
            setMood(host, "laugh", 1800);
        } else if (document.querySelector(".lm-alert-success")) {
            setMood(host, "happy", 2200);
            setTimeout(party, 500);
        }
    }

    // On "extra spicy", every click drops a few crumbs.
    document.addEventListener("pointerdown", function (event) {
        if (spice() === 2) {
            throwCrumbs(event.clientX, event.clientY, 7, 6);
        }
    });

    document.addEventListener("DOMContentLoaded", function () {
        initImps();
        initReels();
        initDancingTitles();
        initSpiceDials();
        initTilt();
        reactToBanners();
    });

    // Shared with each portal's own site.js.
    window.LoyalFx = { party: party, throwCrumbs: throwCrumbs, setMood: setMood };
})();
