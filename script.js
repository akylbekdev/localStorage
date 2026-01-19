function saveData() {
  let text = document.getElementById("text").value;
  localStorage.setItem("myText", text);
}

function getData() {
  let savedText = localStorage.getItem("myText");
  document.getElementById("result").innerText = savedText;
}