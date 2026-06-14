const treatmentSelect = document.querySelector("#treatment-select");
const previewButton = document.querySelector("#preview-button");
const previewText = document.querySelector("#booking-preview");

previewButton.addEventListener("click", () => {
  previewText.textContent = `Selected ritual: ${treatmentSelect.value}.`;
});
