const reasons = [ "The way your eyes sparkle when you laugh.", "How you always know how to make me smile.", "Your kindness toward everyone you meet.", "The way you handle challenges with grace.", "Your amazing taste in music.", "How safe I feel when I'm with you.", "Your passion for things you love.", "The way you remember the little things" ];
const textElement = document.getElementById('reason-text');

function autoUpdateReason() {
    // 1. pick a random reason 
    const randomReason = reasons[Math.floor(Math.random() * reasons.length)];

    // 2. Reset and trigger animation
    if (textElement) {
        textElement.classList.remove('fade-in');
        void textElement.offsetHeight; //forces reflow to restart the animation
        textElement.classList.add('fade-in');

        //3. change the text
    textElement.innerHTML = randomReason;

    }

    
    //4. Fire the confetti
    if (typeof confetti === "function" ){
        confetti ({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6},
            colors: ['ff69b4', '#ff1493', '#ffffff']
        });
    }
}

setInterval(autoUpdateReason,4000); // Update every 4 seconds

//start immediately the page opens
window.onload = autoUpdateReason;

