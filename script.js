// Each line reads: "impact-frequency": "priority"
const RULES = {
  "high-often": "P1",
  "high-sometimes": "P1",
  "high-rarely": "P2", //fixed priority
  "medium-often": "P2",
  "medium-sometimes": "P3",
  "medium-rarely": "P3",
  "low-often": "P3",
  "low-sometimes": "P4",
  "low-rarely": "P4"
};

const form = document.getElementById("bug-form");
const result = document.getElementById("result");

// When the button is clicked, look up the priority and show it.
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const title = document.getElementById("title").value;
  const impact = document.getElementById("impact").value;
  const frequency = document.getElementById("frequency").value;
  const priority = RULES[impact + "-" + frequency];
  result.textContent = priority + ": " + title;
});
