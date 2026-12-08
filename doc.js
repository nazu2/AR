document.querySelector("#target")
.addEventListener("targetFound", () => {
  console.log("found");
});

document.querySelector("#target")
.addEventListener("targetLost", () => {
  console.log("lost");
});
