const validPin = 1234;

const transactionsData = [];

// function to get input values - number - parseInt

function getInputValueNumber(id) {
  const inputFieldValueNumber = parseInt(document.getElementById(id).value);

  return inputFieldValueNumber;
}

// function to get only input value

function getInputValue(id) {
  const inputValue = document.getElementById(id).value;

  return inputValue;
}

// function to GET innerText

function getInnerText(id) {
  const elementValueNumber = parseInt(document.getElementById(id).innerText);

  return elementValueNumber;
}

// function to SET innerText

function setInnerText(value) {
  const availableBalanceElement = document.getElementById("available-balance");

  availableBalanceElement.innerText = value;
}

// function to toggle

function handleToggle(id) {
  const forms = document.getElementsByClassName("form");

  for (const form of forms) {
    form.style.display = "none";
  }

  document.getElementById(id).style.display = "block";
}

// function to toggle button

function handleButtonToggle(id) {
  const formBtns = document.getElementsByClassName("form-btn");

  for (const btn of formBtns) {
    btn.classList.remove("border-[#0874F2]", "bg-[#0874f20d]");

    btn.classList.add("border-[#0808081A]");
  }

  document.getElementById(id).classList.remove("border-[#0808081A]");

  document
    .getElementById(id)
    .classList.add("border-[#0874F2]", "bg-[#0874f20d]");
}

// add money feature
document
  .getElementById("submit-add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();

    const bank = getInputValue("bank");

    // const accountNumber = document.getElementById("account-number").value;
    const accountNumber = getInputValueNumber("account-number");

    const amount = getInputValueNumber("add-amount");

    const pin = getInputValueNumber("add-pin");

    const availableBalance = getInnerText("available-balance");

    // if (accountNumber.length !== 11) {
    //   alert("Please provide a valid account number");
    //   return;
    // }

    if (pin !== validPin) {
      alert("Please provide valid pin number");
      return;
    }

    if (amount <= 0) {
      alert("Invalid Amount");
      return;
    }

    const newAvailableBalance = amount + availableBalance;

    // document.getElementById("available-balance").innerText =
    //   newAvailableBalance;

    setInnerText(newAvailableBalance);

    const data = {
      name: "Add Money",
      date: new Date().toLocaleTimeString(),
    };

    transactionsData.push(data);

    console.log(transactionsData);
  });

// withdraw money feature
document
  .getElementById("withdraw-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();

    const agentNumber = document.getElementById("agent-number").value;

    // const withdrawAmount = parseInt(
    //   document.getElementById("withdraw-amount").value
    // );
    const withdrawAmount = getInputValueNumber("withdraw-amount");

    // const pinNumber = parseInt(document.getElementById("withdraw-pin").value);
    const pinNumber = getInputValueNumber("withdraw-pin");

    // const availableBalance = parseInt(
    //   document.getElementById("available-balance").innerText
    // );

    const availableBalance = getInnerText("available-balance");

    if (withdrawAmount <= 0 || withdrawAmount > availableBalance) {
      alert("Invalid Amount");
      return;
    }

    if (pinNumber !== validPin) {
      alert("Please provide valid pin number");
      return;
    }

    const newAvailableBalance = availableBalance - withdrawAmount;
    // document.getElementById("available-balance").innerText =
    //   newAvailableBalance;
    setInnerText(newAvailableBalance);

    const data = {
      name: "Cash Out",
      date: new Date().toLocaleTimeString(),
    };

    transactionsData.push(data);

    console.log(transactionsData);
  });

document
  .getElementById("open-transactions-btn")
  .addEventListener("click", function () {
    const transactionsContainer = document.getElementById(
      "transactions-container"
    );

    transactionsContainer.innerText = "";

    for (const data of transactionsData) {
      const div = document.createElement("div");
      div.innerHTML = `
      <div
            class="bg-white rounded-xl p-3 flex justify-between items-center my-5"
          >
            <div class="flex items-center gap-3">
              <div class="bg-[#f4f5f7] p-3 rounded-full">
                <img src="./assets/wallet1.png" class="mx-auto" alt="" />
              </div>
              <div>
                <h1 class="text-[16px] font-[600]">${data.name}</h1>
                <p class="text-[12px] font-[400]">${data.date}</p>
              </div>
            </div>

            <i class="fa-solid fa-ellipsis-vertical"></i>
          </div>
      
      `;

      transactionsContainer.appendChild(div);
    }
  });

// toggling feature

document
  .getElementById("open-add-money-btn")
  .addEventListener("click", function () {
    // document.getElementById("add-money-parent").style.display = "block";
    // document.getElementById("cash-out-parent").style.display = "none";
    // document.getElementById("transfer-money-parent").style.display = "none";

    // const forms = document.getElementsByClassName("form");

    // for (const form of forms) {
    //   form.style.display = "none";
    // }

    // document.getElementById("add-money-parent").style.display = "block";

    handleToggle("add-money-parent");

    // const formBtns = document.getElementsByClassName("form-btn");

    // for (const btn of formBtns) {
    //   btn.classList.remove("border-[#0874F2]", "bg-[#0874f20d]");

    //   btn.classList.add("border-[#0808081A]");
    // }

    // document
    //   .getElementById("open-add-money-btn")
    //   .classList.remove("border-[#0808081A]");

    // document
    //   .getElementById("open-add-money-btn")
    //   .classList.add("border-[#0874F2]", "bg-[#0874f20d]");

    handleButtonToggle("open-add-money-btn");
  });

document
  .getElementById("open-cash-out-btn")
  .addEventListener("click", function () {
    // document.getElementById("cash-out-parent").style.display = "block";
    // document.getElementById("add-money-parent").style.display = "none";
    // document.getElementById("transfer-money-parent").style.display = "none";

    // const forms = document.getElementsByClassName("form");

    // for (const form of forms) {
    //   form.style.display = "none";
    // }

    // document.getElementById("cash-out-parent").style.display = "block";

    handleToggle("cash-out-parent");

    // const formBtns = document.getElementsByClassName("form-btn");

    // for (const btn of formBtns) {
    //   btn.classList.remove("border-[#0874F2]", "bg-[#0874f20d]");

    //   btn.classList.add("border-[#0808081A]");
    // }

    // document
    //   .getElementById("open-cash-out-btn")
    //   .classList.remove("border-[#0808081A]");

    // document
    //   .getElementById("open-cash-out-btn")
    //   .classList.add("border-[#0874F2]", "bg-[#0874f20d]");

    handleButtonToggle("open-cash-out-btn");
  });

document
  .getElementById("open-transfer-money-btn")
  .addEventListener("click", function () {
    // document.getElementById("transfer-money-parent").style.display = "block";
    // document.getElementById("add-money-parent").style.display = "none";
    // document.getElementById("cash-out-parent").style.display = "none";

    // const forms = document.getElementsByClassName("form");

    // for (const form of forms) {
    //   form.style.display = "none";
    // }

    // document.getElementById("transfer-money-parent").style.display = "block";

    handleToggle("transfer-money-parent");

    // const formBtns = document.getElementsByClassName("form-btn");

    // for (const btn of formBtns) {
    //   btn.classList.remove("border-[#0874F2]", "bg-[#0874f20d]");

    //   btn.classList.add("border-[#0808081A]");
    // }

    // document
    //   .getElementById("open-transfer-money-btn")
    //   .classList.remove("border-[#0808081A]");

    // document
    //   .getElementById("open-transfer-money-btn")
    //   .classList.add("border-[#0874F2]", "bg-[#0874f20d]");

    handleButtonToggle("open-transfer-money-btn");
  });

document
  .getElementById("open-get-bonus-btn")
  .addEventListener("click", function () {
    // const forms = document.getElementsByClassName("form");

    // for (const form of forms) {
    //   form.style.display = "none";
    // }

    // document.getElementById("get-bonus-parent").style.display = "block";

    handleToggle("get-bonus-parent");

    // const formBtns = document.getElementsByClassName("form-btn");

    // for (const btn of formBtns) {
    //   btn.classList.remove("border-[#0874F2]", "bg-[#0874f20d]");

    //   btn.classList.add("border-[#0808081A]");
    // }

    // document
    //   .getElementById("open-get-bonus-btn")
    //   .classList.remove("border-[#0808081A]");

    // document
    //   .getElementById("open-get-bonus-btn")
    //   .classList.add("border-[#0874F2]", "bg-[#0874f20d]");

    handleButtonToggle("open-get-bonus-btn");
  });

document
  .getElementById("open-pay-bill-btn")
  .addEventListener("click", function () {
    handleToggle("pay-bill-parent");

    handleButtonToggle("open-pay-bill-btn");
  });

document
  .getElementById("open-transactions-btn")
  .addEventListener("click", function () {
    handleToggle("transactions-parent");

    handleButtonToggle("open-transactions-btn");
  });
