const eyes = document.querySelectorAll('.watch-eye');
window.addEventListener('pointermove', (event) => {
  eyes.forEach((eye) => {
    const rect = eye.getBoundingClientRect();
    const angle = Math.atan2(event.clientY - rect.top - rect.height / 2, event.clientX - rect.left - rect.width / 2);
    const distance = rect.width * 0.055;
    eye.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    eye.style.setProperty('--dy', `${Math.sin(angle) * distance * 0.6}px`);
  });
});
