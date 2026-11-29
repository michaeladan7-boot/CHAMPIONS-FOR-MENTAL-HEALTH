// ==========================================================================
// donate.js — used only by donate.html
// Shows the Mobile Money number from site-config.js and lets visitors copy it.
// ==========================================================================
const momoNumber = document.getElementById("momo-number");
const momoName = document.getElementById("momo-name");
const copyButton = document.getElementById("copy-momo");
const donateMessage = document.getElementById("donate-message");

momoNumber.textContent = MOMO_NUMBER;
if (MOMO_NAME) {
  momoName.textContent = "Name: " + MOMO_NAME;
  momoName.hidden = false;
}

copyButton.addEventListener("click", () => {
  const digits = MOMO_NUMBER.replace(/\s/g, "");
  const done = () => donateMessage.classList.add("show");
  if (navigator.clipboard) {
    navigator.clipboard.writeText(digits).then(done, done);
  } else {
    done();
  }
});
