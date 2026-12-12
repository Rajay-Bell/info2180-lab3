document.addEventListener("DOMContentLoaded", function () {
  const squares = document.querySelectorAll("#board div");
  const status = document.getElementById("status");
  const newGameButton = document.querySelector(".btn");
  const originalMessage = status.textContent;
  let boardState = Array(9).fill("");
  let currentPlayer = "X";
  let gameOver = false;

  const winningLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
  ];

  function checkWinner() {
    for (let i = 0; i < winningLines.length; i++) {
      const a = winningLines[i][0];
      const b = winningLines[i][1];
      const c = winningLines[i][2];

      if (boardState[a] !== "" && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
        return boardState[a]; 
      }
    }
    return null;
  }

  for (let i = 0; i < squares.length; i++) {
    squares[i].classList.add("square");
    
    squares[i].addEventListener("click", function () {
      if (boardState[i] !== "" || gameOver) {
         return;
      }

      squares[i].textContent = currentPlayer;
      squares[i].classList.add(currentPlayer);
      boardState[i] = currentPlayer;

      const winner = checkWinner();
      if (winner !== null) {
        status.textContent = "Congratulations! " + winner + " is the Winner!";
        status.classList.add("you-won");
        gameOver = true;
      }

      currentPlayer = currentPlayer === "X" ? "O" : "X";
    });

    squares[i].addEventListener("mouseover", function () {
	squares[i].classList.add("hover");
    });

    squares[i].addEventListener("mouseout", function () {
	squares[i].classList.remove("hover");
    });
  }
  
  newGameButton.addEventListener("click", function () {
    for (let i = 0; i < squares.length; i++) {
      boardState[i] = "";
      squares[i].textContent = "";
      squares[i].classList.remove("X");
      squares[i].classList.remove("O");
    }

    status.textContent = originalMessage;
    status.classList.remove("you-won");
    currentPlayer = "X";
    gameOver = false;
  });
});