let chaosActive = false;
let chaosInterval = null;

window.triggerChaos = () => {
    chaosActive = true;
    
    const elementsToMessWith = [
        document.getElementById('brew-button'),
        document.getElementById('teapot'),
        document.getElementById('log-container'),
        document.querySelector('h1'),
        document.querySelector('.subtitle'),
        document.getElementById('ritual-input')
    ];
    
    // Add CSS keyframe classes
    document.getElementById('teapot').classList.add('chaos-wiggle');
    document.getElementById('log-container').classList.add('chaos-shake');
    
    const button = document.getElementById('brew-button');
    if (!button.classList.contains('chaos-absolute')) {
        button.classList.add('chaos-absolute');
        // Initial random position
        moveButtonRandomly(button);
    }
    
    // Start color chaos
    if (!chaosInterval) {
        chaosInterval = setInterval(() => {
            // Randomize background hue
            const bgHue = Math.floor(Math.random() * 360);
            document.body.style.backgroundColor = `hsl(${bgHue}, 80%, 85%)`;
            
            // Randomize elements
            elementsToMessWith.forEach(el => {
                if (el) {
                    const hue = Math.floor(Math.random() * 360);
                    const isBg = Math.random() > 0.5;
                    if (isBg) {
                        el.style.backgroundColor = `hsl(${hue}, 100%, 70%)`;
                        el.style.color = '#fff';
                    } else {
                        el.style.color = `hsl(${hue}, 100%, 30%)`;
                    }
                    
                    // Rotate font
                    if (Math.random() > 0.7) {
                        el.style.transform = `rotate(${Math.random() * 20 - 10}deg)`;
                    } else {
                        el.style.transform = 'none';
                    }
                }
            });
            
            // Move button around
            moveButtonRandomly(button);
            
        }, 800); // update every 800ms
    }
};

function moveButtonRandomly(button) {
    const maxX = window.innerWidth - button.offsetWidth - 40;
    const maxY = window.innerHeight - button.offsetHeight - 40;
    
    const newX = Math.max(20, Math.random() * maxX);
    const newY = Math.max(20, Math.random() * maxY);
    
    button.style.left = `${newX}px`;
    button.style.top = `${newY}px`;
}

window.resetChaos = () => {
    chaosActive = false;
    clearInterval(chaosInterval);
    chaosInterval = null;
    
    document.body.style.backgroundColor = '';
    
    const elementsToMessWith = [
        document.getElementById('brew-button'),
        document.getElementById('teapot'),
        document.getElementById('log-container'),
        document.querySelector('h1'),
        document.querySelector('.subtitle'),
        document.getElementById('ritual-input')
    ];
    
    // Remove inline styles
    elementsToMessWith.forEach(el => {
        if (el) {
            el.style.backgroundColor = '';
            el.style.color = '';
            el.style.transform = '';
            el.className = el.className.replace(/chaos-[a-z]+/g, '').trim();
            if (el.id === 'brew-button') {
                el.style.left = '';
                el.style.top = '';
                el.style.position = '';
            }
        }
    });
};
