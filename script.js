function toggleSpecialization() {
  const course = document.getElementById("course").value;
  const box = document.getElementById("specializationBox");

  if (course === "BCA") {
    box.style.display = "block";
  } else {
    box.style.display = "none";
  }
}