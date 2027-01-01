let position = 0;
let timer;

function slide(direction) {
    const reel = document.getElementById("screenshots");
    const [first, second] = reel.querySelectorAll(":scope > button");
    const step = second.offsetLeft - first.offsetLeft;
    const end = reel.scrollWidth - reel.clientWidth;

    if (direction === 1) {
        position = position > end - 5 ? 0 : Math.min(position + step, end);
    } else {
        position = position < 5 ? end : Math.max(position - step, 0);
    }

    reel.scrollTo({ left: position, behavior: "smooth" });
}

function trackSwipe(reel) {
    clearTimeout(timer);
    timer = setTimeout(() => position = reel.scrollLeft, 150);
}
