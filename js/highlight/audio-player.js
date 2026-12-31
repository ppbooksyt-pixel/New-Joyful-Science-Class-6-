var _isPlaying = false;
var _isPaused = false;
var currentAudio = null;
var triggeringElement = null;

function isPlaying() {
	return _isPlaying;
}

function isPaused() {
	return _isPaused;
}

function stopVoiceover() {
	_isPlaying = false;
	_isPaused = false;
	if (currentAudio) {
		currentAudio.pause();
		currentAudio.currentTime = 0;
		currentAudio = null;
	}
	resetHighlighting();
}

function pauseVoiceover() {
	if (_isPlaying && currentAudio) {
		currentAudio.pause();
		_isPlaying = false;
		_isPaused = true;
		updateButtonStates();
	} else {
		console.log("Pause conditions not met");
	}
}

function resumeVoiceover() {
	if (_isPaused && currentAudio) {
		currentAudio
			.play()
			.then(() => {
				_isPlaying = true;
				_isPaused = false;
				updateButtonStates();

				audioElementOnEnded(currentAudio);
			})
			.catch((error) => {
				console.error("Error resuming audio:", error);
				stopVoiceover(); // Reset state if there's an error
			});
	} else {
		console.log("Resume conditions not met");
		stopVoiceover(); // Reset state if conditions are not met
	}
}

function playVoiceover(currentPage, voiceOverOnly = false) {
	console.log("playVoiceover called, _isPlaying:", _isPlaying);
	if (_isPlaying) {
		stopVoiceover();
		return;
	}

	stopVoiceover();
	_isPlaying = true;
	_isPaused = false;

	const audioElement = createAudioElement(currentPage);
	words = getWordsPerPage(currentPage);

	playNextAudio(audioElement, currentPage, words, voiceOverOnly);
	updateButtonStates();
}

function createAudioElement(currentPage) {
	let audioContainer = document.getElementById("audioContainer");
	if (!audioContainer) {
		audioContainer = document.createElement("div");
		audioContainer.id = "audioContainer";
		audioContainer.style.display = "none";
		document.body.appendChild(audioContainer);
	} else {
		audioContainer.innerHTML = "";
	}
	const audio = document.createElement("audio");
	audio.src = `resources/audio/page_${currentPage}.mp3`;
	audioContainer.appendChild(audio);
	return audio;
}

function getWordsPerPage(currentPage) {
	return document.querySelectorAll(`#page-${currentPage}-words span`);
}

function playNextAudio(audioElement, currentPage, words, voiceOverOnly) {
	audioElement.addEventListener("loadedmetadata", () => {
		audioElement.play().then(() => {
			currentAudio = audioElement;
			console.log("Audio playing for page:", currentPage);
			if (!voiceOverOnly) {
				highlightWords(audioElement, words, currentPage);
			}
		});
	});
	audioElementOnEnded(audioElement);
}

function updateButtonStates() {
	if (triggeringElement) {
		triggeringElement.classList.toggle("playing", _isPlaying);
		triggeringElement.title = _isPlaying ? "Pause" : "Play";
	}
}

function audioElementOnEnded(audio) {
	audio.onended = () => {
		_isPlaying = false;
		_isPaused = false;
		resetHighlighting();
		updateButtonStates();
	};
}