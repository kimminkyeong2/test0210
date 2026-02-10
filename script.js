document.addEventListener('DOMContentLoaded', () => {
    const counterDisplay = document.getElementById('counter');
    const incrementBtn = document.getElementById('increment-btn');

    // Retrieve initial count from localStorage or default to 0
    let count = parseInt(localStorage.getItem('visitorCount')) || 0;
    
    // Update display
    counterDisplay.innerText = count;

    function updateCount() {
        count++;
        localStorage.setItem('visitorCount', count);
        
        // Update text with animation
        counterDisplay.style.transform = 'scale(1.2)';
        counterDisplay.innerText = count;
        
        setTimeout(() => {
            counterDisplay.style.transform = 'scale(1)';
        }, 150);
    }

    incrementBtn.addEventListener('click', (e) => {
        updateCount();
        createRipple(e);
    });

    function createRipple(event) {
        const button = event.currentTarget;
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
        circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
        circle.classList.add('ripple');

        const ripple = button.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }

        button.appendChild(circle);
    }
});
