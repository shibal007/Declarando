
const yesBtn = document.querySelector('#yesBtn');
const noBtn = document.querySelector('#noBtn');

yesBtn.addEventListener('click', function() {
    alert('sabia que ibas a decir que si xddd MUASK');
});

noBtn.addEventListener('mouseover', function() {
    const randomX = Math.random() * 85;
    const randomY = Math.random() * 85;
    noBtn.style.setProperty('top', randomY + '%');
    noBtn.style.setProperty('left', randomX + '%');
    noBtn.style.setProperty('transform', `translate(-${randomX}%, -${randomY}%)`);
});