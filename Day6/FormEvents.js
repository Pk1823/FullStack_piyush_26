document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#event-form");
  const status = document.querySelector("#form-status");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // Prevent default page reload
    const data = Object.fromEntries(new FormData(form)); // Read form fields

    if (!data.title?.trim() || !data.date) {
      if (status) status.textContent = "Title and date are required."; // Basic validation
      return;
    }

    try {
      if (status) status.textContent = "Saving...";
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to save event");

      if (status) status.textContent = "Saved!";
      form.reset(); // Clear form on success
    } catch (err) {
      if (status) status.textContent = err.message; // Show error feedback
    }
  });
});