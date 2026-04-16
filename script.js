// Select all cards and hero contents
const cards = document.querySelectorAll('.card');
const heroContents = document.querySelectorAll('.hero-content');
const body = document.body;

cards.forEach(card => {
    card.addEventListener('click', () => {
        // 1. Remove active class from all cards and add to clicked card
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        // 2. Hide all hero contents and show the targeted one
        const targetId = card.getAttribute('data-target');
        heroContents.forEach(content => content.classList.remove('active'));
        document.getElementById(targetId).classList.add('active');

        // 3. Change Body Theme Color
        const theme = card.getAttribute('data-theme');
        body.className = theme; // This will replace existing theme with new one
    });
});
// navar js 
// Navbar Toggle Logic
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Hamburger icon animation (Optional: Bars change to X)
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-xmark');
    } else {
        icon.classList.replace('fa-xmark', 'fa-bars');
    }
});

// মেনুর লিংকে ক্লিক করলে মেনু নিজে থেকেই বন্ধ হয়ে যাবে (মোবাইলের জন্য)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
    });
});

// আপনার আগের কার্ড চেঞ্জিং লজিক এখানে থাকবে...
const card = document.querySelectorAll('.card');
// (আপনার বাকি কোডটুকু নিচে লিখে দিন)