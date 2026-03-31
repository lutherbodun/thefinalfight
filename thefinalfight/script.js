// Initialize vote counts
let SmoothVotes = 0;
let KingVotes = 0;
let hasVoted = false;  // Flag to track if the user has voted
let votedFor = ''; // To track which candidate the user voted for

// Set up vote buttons
document.getElementById("SmoothButton").addEventListener("click", function() {
    if (!hasVoted) {
        SmoothVotes++;
        votedFor = 'Smooth';
        hasVoted = true;  // Mark as voted
        updateResults();
        disableButtons(); // Disable both buttons after voting
    } else if (votedFor !== 'Smooth') {
        // Allow the user to change their vote
        if (votedFor === 'King') {
            KingVotes--;
        }
        SmoothVotes++;
        votedFor = 'Smooth';
        updateResults();
    }
});

document.getElementById("KingButton").addEventListener("click", function() {
    if (!hasVoted) {
        KingVotes++;
        votedFor = 'King';
        hasVoted = true;  // Mark as voted
        updateResults();
        disableButtons(); // Disable both buttons after voting
    } else if (votedFor !== 'King') {
        // Allow the user to change their vote
        if (votedFor === 'Smooth') {
            SmoothVotes--;
        }
        KingVotes++;
        votedFor = 'King';
        updateResults();
    }
});

// Function to disable both vote buttons
function disableButtons() {
    document.getElementById("SmoothButton").disabled = true;
    document.getElementById("KingButton").disabled = true;
}

// Function to update the display with the latest vote counts
function updateResults() {
    const totalVotesCast = SmoothVotes + KingVotes;
    const SmoothPercentage = totalVotesCast === 0 ? 0 : (SmoothVotes / totalVotesCast) * 100;
    const KingPercentage = totalVotesCast === 0 ? 0 : (KingVotes / totalVotesCast) * 100;

    // Update bar lengths
    document.getElementById("SmoothBar").style.width = SmoothPercentage + '%';
    document.getElementById("KingBar").style.width = KingPercentage + '%';

    // Update vote counts text
    document.getElementById("SmoothVotes").textContent = `Smooth: ${SmoothVotes} votes`;
    document.getElementById("KingVotes").textContent = `King: ${KingVotes} votes`;
}

//All this below here works perfectly....

// Combined window.onload function
window.onload = function() {
    // Embed Twitch stream
    new Twitch.Embed("twitch-embed", {
        channel: "smoothopp",  // Replace with your Twitch channel name
        width: 640,
        height: 480,
        autoplay: true
    });

    // Show the popup menu automatically when the page loads
    const popupMenu = document.getElementById('popupMenu');
    if (popupMenu) {
        popupMenu.style.display = 'block';
        // Disable scrolling when the popup is visible
        document.body.classList.add('no-scroll');
    }
};

// Function to toggle popup menu visibility (if needed)
function togglePopup() {
    const popupMenu = document.getElementById('popupMenu');
    if (popupMenu) {
        if (popupMenu.style.display === 'block') {
            popupMenu.style.display = 'none';
            document.body.classList.remove('no-scroll');  // Enable scrolling again
        } else {
            popupMenu.style.display = 'block';
            document.body.classList.add('no-scroll');  // Disable scrolling
        }
    }
}  