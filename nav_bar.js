const navItems = document.querySelectorAll('.nav-item');

navItems.forEach((item) => {
  item.addEventListener('click', () => {
    document.querySelector('.nav-item.active')?.classList.remove('active');
    item.classList.add('active');
    //  action(item.dataset.target);
    // method('POST');
    console.log(`Navigating to section: ${item.dataset.target} with method: POST`);
  });
});