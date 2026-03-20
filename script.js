const btn = document.getElementById('chaos-btn');
const loadingZone = document.getElementById('loading-zone');
const logText = document.getElementById('brain-log');
const verdict = document.getElementById('verdict');

// The sequence of events (one by one)
const stages = [
    { log: "Checking 1st page of PDF...", result: "WATCH TIKTOK 📱" },
    { log: "Calculated 'C' as a pass...", result: "WATCH YOUTUBE 📺" },
    { log: "Attempting to solve 1 equation...", result: "CRY 😭" },
    { log: "Brain has left the building...", result: "PRAY " },
    { log: "Critical state...", result: "Drop out and become a DJ 😂" },
    { log: "Total System Failure...", result: "GO TO BED 😴" }
];

let currentStage = 0;

btn.addEventListener('click', () => {
    // If we finished the sequence, reset or stop
    if (currentStage >= stages.length) {
        verdict.innerText = "ALREADY IN BED! 💤";
        btn.innerText = "GOODNIGHT";
        return;
    }

    btn.classList.add('hidden');
    verdict.innerText = "";
    loadingZone.classList.remove('hidden');
    logText.innerText = stages[currentStage].log;

    // A quick "Processing" delay to build tension
    setTimeout(() => {
        loadingZone.classList.add('hidden');
        verdict.innerText = stages[currentStage].result;
        
        // Move to the next stage for the next click
        currentStage++;
        
        btn.classList.remove('hidden');
        
        // Update button text based on how close we are to the end
        if (currentStage < stages.length) {
            btn.innerText = "STILL NOT STUDYING? CLICK AGAIN";
        } else {
            btn.innerText = "FINALLY...";
        }
    }, 1500); 
});
