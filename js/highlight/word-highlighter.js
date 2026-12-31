function highlightWords(audio, words, page) {
	const pageData = highlightTextData[page];
	let wordIndex = 0;
	let animationFrameId = null;

	function update() {
		const currentTime = audio.currentTime;

		while (
			wordIndex < pageData.length &&
			(pageData[wordIndex].start <= currentTime ||
				currentTime >= audio.duration - 0.1)
		) {
			const word = words[wordIndex];
			const wordData = pageData[wordIndex];
			const duration = wordData.end - wordData.start;

			word.classList.add("animate");
			word.style.transition = `background-position ${duration}s linear`;

			wordIndex++;
		}

		if (wordIndex < pageData.length && !audio.paused) {
			animationFrameId = requestAnimationFrame(update);
		} else if (currentTime >= audio.duration - 0.1) {
			highlightRemainingWords(words, wordIndex, pageData.length);
			if (animationFrameId) {
				cancelAnimationFrame(animationFrameId);
				animationFrameId = null;
			}
		}
	}

	function pauseHighlighting() {
		if (animationFrameId) {
			cancelAnimationFrame(animationFrameId);
			animationFrameId = null;
		}
	}

	function resumeHighlighting() {
		if (!animationFrameId) {
			animationFrameId = requestAnimationFrame(update);
		}
	}

	audio.addEventListener("pause", pauseHighlighting);
	audio.addEventListener("play", resumeHighlighting);

	animationFrameId = requestAnimationFrame(update);

	// Return a cleanup function
	return () => {
		audio.removeEventListener("pause", pauseHighlighting);
		audio.removeEventListener("play", resumeHighlighting);
		if (animationFrameId) {
			cancelAnimationFrame(animationFrameId);
		}
	};
}

function highlightRemainingWords(words, startIndex, endIndex) {
	for (let i = startIndex; i < endIndex; i++) {
		words[i].classList.add("animate");
	}
}

function resetHighlighting() {
	document
		.querySelectorAll(".highlight-overlay span")
		.forEach((word) => word.classList.remove("animate"));
}