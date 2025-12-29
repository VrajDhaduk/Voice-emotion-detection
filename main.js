


/* ---------------- Upload Audio ---------------- */
const audioUpload = document.getElementById("audioUpload");
const audioPlayer = document.getElementById("audioPlayer");

audioUpload.addEventListener("change", () => {
  const file = audioUpload.files[0];
  if (file) {
    audioPlayer.src = URL.createObjectURL(file);
  }
});

/* ---------------- Audio Recording ---------------- */
let mediaRecorder;
let audioChunks = [];

async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  mediaRecorder = new MediaRecorder(stream);
  audioChunks = [];

  mediaRecorder.ondataavailable = e => audioChunks.push(e.data);

  mediaRecorder.onstop = () => {
    const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
    document.getElementById("recordedAudio").src =
      URL.createObjectURL(audioBlob);
    stream.getTracks().forEach(track => track.stop()); // stop mic
  };

  mediaRecorder.start();
}

function stopRecording() {
  if (mediaRecorder) mediaRecorder.stop();
}

/* ---------------- Video Recording ---------------- */
let videoStream;

async function startVideo() {
  videoStream = await navigator.mediaDevices.getUserMedia({
    video: true,
    audio: true
  });
  document.getElementById("videoPreview").srcObject = videoStream;
}

function stopVideo() {
  if (videoStream) {
    videoStream.getTracks().forEach(track => track.stop());
    document.getElementById("videoPreview").srcObject = null;
  }
}

/* ---------------- Emotion Generator (Demo Logic) ---------------- */
function generateEmotion() {
  const emotions = ["Happy 😊", "Sad 😢", "Angry 😠", "Neutral 😐", "Fear 😨"];
  const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
  document.getElementById("emotionResult").innerText =
    "Detected Emotion: " + randomEmotion;
}
function generateEmotion1() {
    const emotions = ["Happy 😊", "Sad 😢", "Angry 😠", "Neutral 😐", "Fear 😨"];
    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    document.getElementById("emotionResult1").innerText =
      "Detected Emotion: " + randomEmotion;
  }
  function generateEmotion2() {
    const emotions = ["Happy 😊", "Sad 😢", "Angry 😠", "Neutral 😐", "Fear 😨"];
    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    document.getElementById("emotionResult2").innerText =
      "Detected Emotion: " + randomEmotion;
  }


/* ================= FEEDBACK LOGIC ================= */

const feedbackModal = document.getElementById("feedbackModal");
const fbName = document.getElementById("fbName");

// Auto-fill username
fbName.value = localStorage.getItem("user") || "Guest";

function openFeedback() {
  feedbackModal.style.display = "flex";
}

function closeFeedback() {
  feedbackModal.style.display = "none";
}

function submitFeedback() {
  const rating = document.getElementById("fbRating").value;
  const message = document.getElementById("fbMessage").value;

  if (!rating || !message) {
    alert("Please complete all fields");
    return;
  }

  const feedbackData = {
    user: fbName.value,
    rating: rating,
    message: message,
    date: new Date().toLocaleString()
  };

  let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
  feedbacks.push(feedbackData);
  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

  alert("✅ Feedback submitted successfully!");

  document.getElementById("fbRating").value = "";
  document.getElementById("fbMessage").value = "";

  closeFeedback();
}


  
  // Generate emotion
  
  

  
  // Download PDF with graph
 