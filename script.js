const resultElement = document.querySelector("[data-results]");
const openedChestsElement = document.querySelector("[data-display-chests]");
const highestRollElement = document.querySelector("[data-display-closest-roll]");
const totalTokensElement = document.querySelector("[data-display-total-tokens]");
const chanceElement = document.querySelector("[data-display-chance]");
const openChestButton = document.querySelector("[data-open-chest]");
const deleteDataButton = document.querySelector("[data-reset-data]")
const chance = 137500;
let gotToken = false;

let rolledNumber;
let chestsOpened = localStorage.getItem("PirateShopRollerTotalChestsOpened") != null
    ? parseInt(localStorage.getItem("PirateShopRollerTotalChestsOpened"))
    : 0;
let closestRoll = localStorage.getItem("PirateShopRollerClosestEverRoll") != null
    ? parseInt(localStorage.getItem("PirateShopRollerClosestEverRoll"))
    : 0;
let totalTokens = localStorage.getItem("PirateShopRollerTotalAmountOfTokensEver") != null
    ? parseInt(localStorage.getItem("PirateShopRollerTotalAmountOfTokensEver"))
    : 0;

openedChestsElement.textContent = "Chests Opened: " + chestsOpened.toLocaleString();
highestRollElement.textContent = "Closest Roll: " + closestRoll.toLocaleString();
totalTokensElement.textContent = "Total Tokens: " + totalTokens.toLocaleString();
chanceElement.textContent = "Predicted Chance: " + percentageFormatter(1 - ((1 - 1/chance)**chestsOpened));

openChestButton.addEventListener("click", rollOdds);

deleteDataButton.addEventListener("click", () => {
    if (confirm("Are You Sure You want to delete your data? (Chests Opened, Closest Chance, and Total Tokens ever recieved)?")) {
        localStorage.setItem("PirateShopRollerTotalChestsOpened", 0);
        localStorage.setItem("PirateShopRollerClosestEverRoll", 0);
        localStorage.setItem("PirateShopRollerTotalAmountOfTokensEver", 0);
        location.reload();
    }
});

function getRandomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
};

function rollOdds() {
    gotToken = false;
    rolledNumber = getRandomInt(1, chance + 1);
    chestsOpened++;
    if (rolledNumber == chance) {
        alert("YOU GOT IT");
        gotToken = true;
        totalTokens++;
        resultElement.textContent = "Result: You got the Token, it only took " + chestsOpened.toLocaleString() + " chests.";
    } else {
        closestRoll = rolledNumber > closestRoll
        ? rolledNumber
        : closestRoll;
        resultElement.textContent = "Result: You didnt get it, your number was " + rolledNumber.toLocaleString() + "; you must hit " + chance.toLocaleString() + " to get the token";
    }
    openedChestsElement.textContent = "Chests Opened: " + chestsOpened.toLocaleString();
    highestRollElement.textContent = "Closest Roll: " + closestRoll.toLocaleString();
    totalTokensElement.textContent = "Total Tokens: " + totalTokens.toLocaleString();
    chanceElement.textContent = "Predicted Chance: " + percentageFormatter((1 - Math.pow((1 - 1/chance),chestsOpened)));
    storeValues();
}

function storeValues() {
    localStorage.setItem("PirateShopRollerTotalChestsOpened", chestsOpened);
    localStorage.setItem("PirateShopRollerClosestEverRoll", closestRoll);
    localStorage.setItem("PirateShopRollerTotalAmountOfTokensEver", totalTokens);
}

// src: https://learnersbucket.com/examples/javascript/format-a-number-to-percentage-in-javascript/
function percentageFormatter(num) {
  return new Intl.NumberFormat('default', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 8,
  }).format(num / 100);
}

function rollTillToken() {
    while(!gotToken) {
        rollOdds();
    }
}