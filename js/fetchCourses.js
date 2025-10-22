document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("coursesContainer");
  const status = document.getElementById("statusMessage");

  try {
    status.textContent = "Loading courses...";

    const response = await fetch("./data/courses.json");
    if (!response.ok) throw new Error("Failed to fetch data");

    const courses = await response.json();

    status.textContent = ""; 

    courses.forEach(course => {
      const card = document.createElement("div");
      card.classList.add("course-card");
      card.innerHTML = `
        <img src="${course.image}" alt="${course.title}" class="course-img">
        <h3>${course.title}</h3>
        <p>${course.description}</p>
      `;
      container.appendChild(card);
    });
  } catch (error) {
    status.textContent = "⚠️ Failed to load courses.";
    console.error("Error fetching data:", error);
  }
});