const searchInput = document.getElementById("search");
const resultsDiv = document.getElementById("results");

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
      fetchResults(searchTerm);
    }
  }
});

async function fetchResults(searchTerm) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${searchTerm}&utf8=&format=json&origin=*`;

  resultsDiv.innerHTML = "<p>Loading...</p>";

  try {
    const res = await fetch(url);
    const data = await res.json();
    const results = data.query.search;

    if (results.length > 0) {
      showResults(results);
    } else {
      resultsDiv.innerHTML = "<p>No results found</p>";
    }
  } catch (err) {
    resultsDiv.innerHTML = "<p>Error loading results!</p>";
    console.error(err);
  }
}

function showResults(results) {
  resultsDiv.innerHTML = ""; 
  results.forEach((item) => {
    const div = document.createElement("div");
    div.className = "result";
    div.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.snippet}...</p>
      <a href="https://en.wikipedia.org/?curid=${item.pageid}" target="_blank">
        Read more →
      </a>
    `;
    resultsDiv.appendChild(div);
  });
}
