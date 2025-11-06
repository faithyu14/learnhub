// Quiz functionality
document.getElementById('quiz-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const answer = document.querySelector('input[name="q1"]:checked');
    const result = document.getElementById('quiz-result');
    if (answer && answer.value === 'a') {
        result.textContent = 'Correct! A variable is a container for data.';
        result.style.color = 'green';
    } else {
        result.textContent = 'Incorrect. Try again!';
        result.style.color = 'red';
    }
});

// Contact form functionality (basic client-side validation)
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const result = document.getElementById('form-result');
    if (name && email && message) {
        result.textContent = 'Thank you for your message! We\'ll get back to you soon.';
        result.style.color = 'green';
        // In a real app, send data to server here
    } else {
        result.textContent = 'Please fill in all fields.';
        result.style.color = 'red';
    }
});