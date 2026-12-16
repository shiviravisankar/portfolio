/*------------- handwriting: types once, then the caret leaves -------------*/

(function () {
    const wrap = document.getElementById("handwriting");
    if (!wrap) return;

    const target = wrap.querySelector(".typed");
    const text = wrap.querySelector(".ghost").textContent;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (still) {
        target.textContent = text;
        wrap.classList.add("done");
        return;
    }

    let i = 0;

    function step() {
        i++;
        target.textContent = text.slice(0, i);

        if (i >= text.length) {
            setTimeout(() => wrap.classList.add("done"), 1600);
            return;
        }

        const ch = text[i - 1];
        setTimeout(step, ch === "," || ch === "'" ? 180 : 80);
    }

    setTimeout(step, 450);
})();
