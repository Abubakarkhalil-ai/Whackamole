document.addEventListener("DOMContentLoaded", () => {
  const rankingTable = document.getElementById("rankingTable");
  if (!rankingTable) return;

  const rankings = JSON.parse(localStorage.getItem("rankings")) || [];
  const currentEmail = localStorage.getItem("currentUser");

  // Sort by score descending
  rankings.sort((a, b) => b.score - a.score);

  // Limit to top 10
  const top10 = rankings.slice(0, 10);

  // Clear table
  rankingTable.innerHTML = "";

  top10.forEach(entry => {
    const tr = document.createElement("tr");

    if (entry.email && entry.email === currentEmail) {
      tr.classList.add("highlight");
    }

    const nameTd = document.createElement("td");
    nameTd.textContent = entry.name || "Guest";

    const scoreTd = document.createElement("td");
    scoreTd.textContent = entry.score != null ? entry.score : "";

    tr.appendChild(nameTd);
    tr.appendChild(scoreTd);
    rankingTable.appendChild(tr);
  });
});
