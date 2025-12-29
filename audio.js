const audioUpload = document.getElementById("audioUpload");
const audioPlayer = document.getElementById("audioPlayer");

audioUpload.addEventListener("change", () => {
  const file = audioUpload.files[0];
  if (file) {
    audioPlayer.src = URL.createObjectURL(file);
    localStorage.setItem("audioAdded", "true");
  }
});
let recorder, stream, chunks = [];

async function startRecording() {
  stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  recorder = new MediaRecorder(stream);
  chunks = [];

  recorder.ondataavailable = e => chunks.push(e.data);
  recorder.onstop = () => {
    const blob = new Blob(chunks);
    document.getElementById("recordedAudio").src =
      URL.createObjectURL(blob);
    stream.getTracks().forEach(t => t.stop());
    localStorage.setItem("audioAdded", "true");
  };

  recorder.start();
}

function stopRecording() {
  recorder.stop();
}
