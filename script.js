function append(val) {
  document.getElementById("display").value += val;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function calculate() {
  try {
    const result = eval(document.getElementById("display").value);
    document.getElementById("display").value = result;
    addToHistory(result);
  } catch (error) {
    document.getElementById("display").value = "Error";
  }
}

function square() {
  let val = document.getElementById("display").value;
  let result = Math.pow(val, 2);
  document.getElementById("display").value = result;
  addToHistory(result);
}

function sqrt() {
  let val = document.getElementById("display").value;
  let result = Math.sqrt(val);
  document.getElementById("display").value = result;
  addToHistory(result);
}

function sin() {
  let val = document.getElementById("display").value;
  let result = Math.sin(toRadians(val)).toFixed(4);
  document.getElementById("display").value = result;
  addToHistory(result);
}

function cos() {
  let val = document.getElementById("display").value;
  let result = Math.cos(toRadians(val)).toFixed(4);
  document.getElementById("display").value = result;
  addToHistory(result);
}

function tan() {
  let val = document.getElementById("display").value;
  let result = Math.tan(toRadians(val)).toFixed(4);
  document.getElementById("display").value = result;
  addToHistory(result);
}

function toRadians(degree) {
  return degree * (Math.PI / 180);
}

function addToHistory(result) {
  const list = document.getElementById("historyList");
  const item = document.createElement("li");
  item.textContent = result;
  list.prepend(item);
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}

function speakResult() {
  const result = document.getElementById("display").value;
  if ("speechSynthesis" in window) {
    const msg = new SpeechSynthesisUtterance('The result is ${result}');
    window.speechSynthesis.speak(msg);
  } else {
    alert("Speech not supported in your browser.");
  }
}