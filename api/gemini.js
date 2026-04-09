/**
 * Mocks the Gemini AI prediction for the teapot's mood.
 * Returns true if obedient, false if disobedient (HTTP 418).
 * @param {string} ritualText 
 * @returns {Promise<boolean>}
 */
async function predictMood(ritualText) {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Give it a 20% chance of actually working
            // Or if they type exactly "sudo brew", it always works.
            if (ritualText.toLowerCase() === 'sudo brew') {
                resolve(true); // obedient
            } else {
                const rng = Math.random();
                resolve(rng < 0.2); // 20% chance to be in a good mood
            }
        }, 600); // Network simulation
    });
}

window.teapotAI = {
    predictMood
};
