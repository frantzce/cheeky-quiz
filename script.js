const yesBtn = document.getElementById("yes-button");
const noBtn = document.getElementById("no-button");

yesBtn.addEventListener('click', () => {
    // window.location.href = 'page2.html';
    const page1 = document.querySelector('.page-1');
    page1.classList.remove('active');
    const page2 = document.querySelector('.page-2');
    page2.classList.add('active');
});

noBtn.addEventListener('mouseover', () => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const randomX = Math.random() * width;
    const randomY = Math.random() * height;

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});
