document.addEventListener('DOMContentLoaded', () => {
    const brewButton = document.getElementById('brew-button');
    const ritualInput = document.getElementById('ritual-input');
    const logContainer = document.getElementById('log-container');
    const teapot = document.getElementById('teapot');
    
    function addLog(message, type = 'system') {
        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;
        
        let prefix = '';
        if (type === 'user') prefix = 'You: ';
        else if (type === 'error') prefix = 'TEAPOT: ';
        else if (type === 'success') prefix = 'TEAPOT: ';
        else prefix = 'Sys: ';
        
        entry.textContent = `${prefix}${message}`;
        logContainer.appendChild(entry);
        logContainer.scrollTop = logContainer.scrollHeight;
    }
    
    brewButton.addEventListener('click', async () => {
        const ritual = ritualInput.value;
        
        addLog(`Brew Coffee button clicked. ${ritual ? `Ritual: "${ritual}"` : ''}`, 'user');
        
        brewButton.disabled = true;
        brewButton.textContent = "Processing... 🤔";
        
        // Predict mood via mock AI
        const isObedient = await window.teapotAI.predictMood(ritual);
        
        brewButton.disabled = false;
        brewButton.textContent = "Brew Coffee ☕";
        
        if (isObedient) {
            addLog("Okay fine, coffee is served ☕", 'success');
            teapot.textContent = "☕"; // Convert into coffee
            // Stop chaos if it was happening
            if (window.resetChaos) window.resetChaos();
        } else {
            addLog("418 I'm a teapot! 🫖", 'error');
            teapot.textContent = "🫖";
            // Start chaos
            if (window.triggerChaos) window.triggerChaos();
        }
        
    });
    
    ritualInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            brewButton.click();
        }
    });
});
