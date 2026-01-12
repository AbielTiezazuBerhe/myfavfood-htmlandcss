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