
const boxes = document.querySelectorAll(".stat-box");

boxes.forEach(box => {
  box.addEventListener("click", function() {
    boxes.forEach(b => b.classList.remove("active"));
    this.classList.add("active");
  });
});