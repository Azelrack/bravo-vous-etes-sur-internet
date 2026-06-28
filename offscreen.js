chrome.runtime.onMessage.addListener(message => {
    if ('playThierry' in message) {
        const audio = new Audio('bravo.mp3');
        audio.volume = 1;
        audio.play();
    }
});