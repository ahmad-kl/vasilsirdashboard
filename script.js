// Function to simulate Video Uploading process
function triggerUpload() {
    const modal = document.getElementById('uploadModal');
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    const title = modal.querySelector('h2');
    const icon = modal.querySelector('.loading-icon');

    // Reset modal state
    modal.style.display = "flex";
    progressBar.style.width = "0%";
    title.innerText = "Encrypting & Uploading...";
    icon.className = "fas fa-cog fa-spin loading-icon";
    progressText.innerText = "Processing video for secure playback. This does not require any technical help.";

    // Simulate progress
    let width = 0;
    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            // Show Success State
            title.innerText = "Upload Complete!";
            icon.className = "fas fa-check-circle loading-icon";
            icon.style.color = "#10b981"; // Success Green
            progressText.innerText = "Video has been encrypted and published to the students dashboard automatically.";
            
            // Auto close after 3 seconds
            setTimeout(() => {
                modal.style.display = "none";
                icon.style.color = "var(--primary)"; // Reset color
            }, 3000);
        } else {
            width += 5; // Increase by 5%
            progressBar.style.width = width + "%";
        }
    }, 150); // Speed of the progress bar
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('uploadModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}