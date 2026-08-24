async function checkGuess() {
  const input = document.getElementById('guess-input');
  const guess = input.value.trim().toUpperCase();
  const resultMessage = document.getElementById('result-message');

  if (!guess) {
    resultMessage.textContent = "Please enter a guess.";
    return;
  }

  const response = await fetch('/check-answer', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({guess: guess})
  });
  const data = await response.json();

  if (data.correct) {
    resultMessage.textContent = `Correct! You found: ${data.word}`;
    input.value = '';
    resultMessage.style.color = "#66fcf1";
  } else {
    resultMessage.textContent = "Sorry, that's not correct. Try again!";
    resultMessage.style.color = "#ff6363";
  }
}
