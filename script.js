function toggleCodes() {
    const codes = document.getElementById("codes");
    const arrow = document.getElementById("arrow");

    if (codes.style.display === "block") {
        codes.style.display = "none";
        arrow.textContent = "⌄";
    } else {
        codes.style.display = "block";
        arrow.textContent = "⌃";
    }
}
  
