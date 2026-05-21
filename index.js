// Sound Effect
const clickSound = new Audio("click.mp3");

function playClickSound() {
  clickSound.currentTime = 0;
  clickSound.play().catch(() => {});
}
const atmSound = new Audio("atmsound.mp3");

function atmClickSound() {
  atmSound.currentTime = 0;
  atmSound.play().catch(() => {});
}

const select = new Audio("select.mp3");

function selectSound() {
  select.currentTime = 0;
  select.play().catch(() => {});
}

let insertBtn = document.getElementById("insertBtn");
let card = document.getElementById("card");
let screen = document.getElementById("screen");

let enteredPin = "";
const correctPin = "1234";
let balance = 5000;
let isCardInserted = false;

// Insert Card
function insert(){
  if (isCardInserted) return;
  playClickSound();
  atmClickSound();
  card.classList.add("inserted");
  insertBtn.disabled = true;

  setTimeout(() => {
    card.classList.add("hidden");
    showPinScreen();
    isCardInserted = true;
  }, 1500);
};
insertBtn.addEventListener("click", insert)

// PIN Screen
function showPinScreen() {
  screen.innerHTML = `
    <h2>Enter Your PIN</h2>
    <h1 id="pinDisplay">****</h1>
    <p>Use the keypad below</p>
  `;
  enteredPin = "";
}

// Keypad Functions
function pressKey(num) {
  if (enteredPin.length < 4) {
    enteredPin += num;
    updatePinDisplay();
    playClickSound();
  }
}

function updatePinDisplay() {
  const display = document.getElementById("pinDisplay");
  if (display) display.innerText = "*".repeat(enteredPin.length);
}

function clearPin() {
  enteredPin = "";
  updatePinDisplay();
  playClickSound();
}

function checkPin() {
  playClickSound();
  if (enteredPin === correctPin) {
    atmClickSound();
    showMenu();
  } else {
    screen.innerHTML = `<h2 style="color:#ff4d4d;">Wrong PIN ❌</h2>`;
    setTimeout(() => {
      showPinScreen();
    }, 1500);
  }
}

// Menu
function showMenu() {
  screen.innerHTML = `
    <h2>ATM MENU</h2>
    <select id="menu" onchange="selectSound();">
      <option value="">Choose Option</option>
      <option value="withdraw">Withdraw Cash</option>
      <option value="deposit">Deposit Cash</option>
      <option value="balance">Check Balance</option>
      <option value="exit">Exit</option>
    </select>
    <button class="continue-btn" onclick="playClickSound(); handleMenu()">Continue</button>
  `;
}

// modal
function showModal(title, content, hasConfirm = false) {
  let modalHTML = `
    <div class="modal" id="customModal">
      <div class="modal-content">
        <h2>${title}</h2>
        ${content}
        <div style="margin-top: 25px;">
          ${
            hasConfirm
              ? `<button class="confirm-btn" onclick="playClickSound(); handleModalConfirm()">Confirm</button>
             <button class="cancel-btn" onclick="playClickSound(); closeModal()">Cancel</button>`
              : `<button class="confirm-btn" onclick="playClickSound(); closeModal()">OK</button>`
          }
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modalHTML);
  document.getElementById("customModal").style.display = "flex";
}

function closeModal() {
  const modal = document.getElementById("customModal");
  if (modal) modal.remove();
}

function handleModalConfirm() {
  if (window.currentAction === "withdraw") {
    let amt = parseFloat(document.getElementById("modalAmount").value);
    if (amt > 0 && amt <= balance) {
      balance -= amt;
      closeModal();
      atmClickSound();
      showModal("Success", `<h1>Rs ${amt}</h1><p>Withdrawn Successfully</p>`);
    } else {
      closeModal();
      showModal(
        "Error",
        `<p style="color:#ff4d4d;">Insufficient Balance or Invalid Amount</p>`,
      );
    }
  } else if (window.currentAction === "deposit") {
    let amt = parseFloat(document.getElementById("modalAmount").value);
    if (amt > 0) {
      balance += amt;
      closeModal();
      atmClickSound();
      showModal("Success", `<h1>Rs ${amt}</h1><p>Deposited Successfully</p>`);
    }
  }
}

// Menu Handler
function handleMenu() {
  let option = document.getElementById("menu").value;

  if (option === "withdraw") {
    window.currentAction = "withdraw";
    showModal(
      "Withdraw Money",
      `
      <input type="number" id="modalAmount" placeholder="Enter amount" autofocus/>
    `,
      true,
    );
  } else if (option === "deposit") {
    window.currentAction = "deposit";
    showModal(
      "Deposit Money",
      `
      <input type="number" id="modalAmount" placeholder="Enter amount" autofocus/>
    `,
      true,
    );
  } else if (option === "balance") {
    showModal("Your Balance", `<h1 style="color:#22c55e;">Rs ${balance}</h1>`);
  } else if (option === "exit") {
    showModal(
      "Thank You ❤️",
      `<p>Transaction Completed.<br>Please take your card.</p>`,
    );

    setTimeout(() => {
      closeModal();
      atmClickSound();
      card.classList.remove("hidden", "inserted");
      insertBtn.disabled = false;
      isCardInserted = false;
      enteredPin = "";
      screen.innerHTML = `
        <h2>Welcome 👋</h2>
        <p>Please Insert Your ATM Card</p>
      `;
    }, 1800);
  }
}
