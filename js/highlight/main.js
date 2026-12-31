function initializeVoiceover() {
	function handlePageTurn() {
		stopVoiceover();
		updateButtonStates();
	}

	function toggleVoiceover(event, page, voiceOverOnly = false) {
		triggeringElement = event.currentTarget;

		if (isPlaying()) {
			pauseVoiceover();
		} else if (isPaused()) {
			resumeVoiceover();
		} else {
			playVoiceover(page, voiceOverOnly);
		}
	}

	$("#book").bind("turned", handlePageTurn);

	// Make toggleVoiceover available globally
	window.toggleVoiceover = toggleVoiceover;
}

// Call the initialization function when the DOM is ready
document.addEventListener("DOMContentLoaded", initializeVoiceover);