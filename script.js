function submitConfession() {
  const to = document.getElementById("to").value.trim();
  const message = document.getElementById("message").value.trim();

  if (message === "") {
    alert("Please write a confession.");
    return;
  }

  const confession = {
    to: to,
    message: message,
    date: new Date().toLocaleString()
  };

  let confessions = JSON.parse(localStorage.getItem("confessions")) || [];
  confessions.push(confession);
  localStorage.setItem("confessions", JSON.stringify(confessions));

  alert("Confession submitted anonymously.");

  document.getElementById("to").value = "";
  document.getElementById("message").value = "";
}
