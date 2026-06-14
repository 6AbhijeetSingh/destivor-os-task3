/* =========================================
   DESTIVOR OS: Core System Architecture
========================================= */

// --- MODULE 1: Protocol Initialization (Task 2 Form Logic) ---
const protocolForm = document.getElementById('protocol-form');
const emailInput = document.getElementById('agent-email');
const taskInput = document.getElementById('task-name');
const emailError = document.getElementById('email-error');
const taskError = document.getElementById('task-error');
const taskList = document.getElementById('task-list');

protocolForm.addEventListener('submit', function(event) {
    event.preventDefault();
    emailError.textContent = "";
    taskError.textContent = "";

    const emailValue = emailInput.value.trim();
    const taskValue = taskInput.value.trim();
    let isValid = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailValue === "") {
        emailError.textContent = "Subject ID required.";
        isValid = false;
    } else if (!emailRegex.test(emailValue)) {
        emailError.textContent = "Invalid format. Use agent@domain.com";
        isValid = false;
    }

    if (taskValue === "") {
        taskError.textContent = "Directive cannot be empty.";
        isValid = false;
    }

    if (isValid) {
        // Create new task element dynamically
        const newTaskItem = document.createElement('li');
        newTaskItem.className = 'task-item';

        const taskText = document.createElement('span');
        taskText.className = 'task-text';
        taskText.textContent = `[${emailValue}] : ${taskValue}`;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'TERMINATE';

        // Add delete functionality
        deleteBtn.addEventListener('click', function() {
            newTaskItem.remove(); 
        });

        newTaskItem.appendChild(taskText);
        newTaskItem.appendChild(deleteBtn);
        taskList.appendChild(newTaskItem);

        // Clear form
        emailInput.value = "";
        taskInput.value = "";
    }
});

// Handle initial static task deletion
const initialDeleteBtn = document.querySelector('.delete-btn');
if (initialDeleteBtn) {
    initialDeleteBtn.addEventListener('click', function() {
        this.parentElement.remove();
    });
}


// --- MODULE 2: Image Carousel (Task 3 UI Interaction) ---
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
let currentSlide = 0;

function updateCarousel(index) {
    // Remove active class from all slides and dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Set active class for the targeted index
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
}

// Next/Previous Button Interaction
nextBtn.addEventListener('click', () => {
    let nextIndex = (currentSlide + 1) % slides.length;
    updateCarousel(nextIndex);
});

prevBtn.addEventListener('click', () => {
    let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    updateCarousel(prevIndex);
});

// Dot Indicator Interaction
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        updateCarousel(index);
    });
});


// --- MODULE 3: Data Fetching (Task 3 API Integration) ---
const quoteText = document.getElementById('api-quote');
const authorText = document.getElementById('api-author');
const fetchBtn = document.getElementById('fetch-quote-btn');

async function fetchNewDirective() {
    try {
        // Display loading state
        quoteText.style.opacity = '0.5';
        quoteText.textContent = "Decrypting incoming transmission...";
        authorText.textContent = "";
        
        // Fetch data from real-time API
        const response = await fetch('https://dummyjson.com/quotes/random');
        const data = await response.json();
        
        // Update DOM with fetched data
        quoteText.style.opacity = '1';
        quoteText.textContent = `"${data.quote}"`;
        authorText.textContent = `- ${data.author}`;
    } catch (error) {
        quoteText.style.opacity = '1';
        quoteText.textContent = "Network isolated. Rely on internal discipline.";
        authorText.textContent = "- System";
        console.error("API Error:", error);
    }
}

// Initialize API fetch on load
window.addEventListener('DOMContentLoaded', fetchNewDirective);

// Fetch new data on user button interaction
fetchBtn.addEventListener('click', fetchNewDirective);