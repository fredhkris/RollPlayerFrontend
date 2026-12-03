let audioContext;

function getAudioContext() {
  if (!audioContext || audioContext.state === 'closed') {
    audioContext = new AudioContext();
  }
  return audioContext;
}

export async function prepareWinnerJingle() {
  await getAudioContext().resume();
}

export async function playWinnerJingle() {
  const context = getAudioContext();
  await context.resume();

  const notes = [523.25, 659.25, 783.99, 1046.5];
  const startTime = context.currentTime;

  notes.forEach((frequency, index) => {
    const start = startTime + index * 0.16;
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = 'triangle';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.16, start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.23);
  });

  window.setTimeout(() => context.close(), 1000);
}
