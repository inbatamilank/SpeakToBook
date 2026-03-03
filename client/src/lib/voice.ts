export function playSuccessVoice(message: string) {
  if ('speechSynthesis' in window) {
    const msg = new SpeechSynthesisUtterance(message);
    msg.rate = 1.0;
    msg.pitch = 1.0;
    window.speechSynthesis.speak(msg);
  } else {
    console.warn("Web Speech API not supported in this browser.");
  }
}
