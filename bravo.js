async function playThierry() {
    if (await chrome.offscreen.hasDocument())
        return;

    await chrome.offscreen.createDocument({
        url: 'offscreen.html',
        reasons: ['AUDIO_PLAYBACK'],
        justification: 'Playing Thierry'
    });

    await chrome.runtime.sendMessage({ playThierry: '' });
}

chrome.runtime.onStartup.addListener(() => playThierry());