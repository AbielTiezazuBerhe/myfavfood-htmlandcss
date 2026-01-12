let slideIndex = 0;
showSlides();

function showSlides() {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    slideIndex++;
    if (slideIndex > slides.length) {slideIndex = 1}    
    slides[slideIndex-1].style.display = "block";  
    setTimeout(showSlides, 3000); // Change image every 3 seconds
}

// Accordion logic
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const content = header.nextElementSibling;
        const isActive = header.classList.contains('active');

        // Close all other items
        document.querySelectorAll('.accordion-header').forEach(h => {
            h.classList.remove('active');
            h.nextElementSibling.style.display = 'none';
        });

        // Toggle current item
        if (!isActive) {
            header.classList.add('active');
            content.style.display = 'block';
        }
    });
});

const facts = [
    "Zigni is traditionally made with Berbere, a spicy Ethiopian/Eritrean spice blend.",
    "It is usually served on top of Injera, which acts as both a plate and a spoon!",
    "The key to a great Zigni is slow-cooking the onions until they almost disappear.",
    "Zigni is often considered the national dish of Eritrea.",
    "Traditional Zigni is made with beef, but lamb and goat versions are also popular."
];

const factBtn = document.getElementById('fact-btn');
const factDisplay = document.getElementById('fact-display');

factBtn.addEventListener('click', () => {
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    factDisplay.textContent = randomFact;
    
    // Add a little animation effect
    factDisplay.style.opacity = 0;
    setTimeout(() => {
        factDisplay.style.opacity = 1;
    }, 50);
});