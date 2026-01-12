document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.querySelector('.menu-button');
    const navList = document.querySelector('.nav-list');
    const overlay = document.querySelector('.overlay');

    // Assuming there's a close icon for the menu, let's add it dynamically or ensure it's in HTML
    // For simplicity, we'll toggle the menu icon itself.
    // If you have a separate close icon, you'd swap the src of the menuButton img.

    menuButton.addEventListener('click', () => {
        navList.classList.toggle('active');
        overlay.classList.toggle('active');
        // Optionally change the menu icon to a close icon
        const menuIcon = menuButton.querySelector('img');
        if (navList.classList.contains('active')) {
            menuIcon.src = 'assets/images/icon-menu-close.svg'; // Assuming you have this asset
        } else {
            menuIcon.src = 'assets/images/icon-menu.svg';
        }
    });
});