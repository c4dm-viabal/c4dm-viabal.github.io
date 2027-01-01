// Publications page: citation counts from OpenAlex (a free, open index of research papers).
// One request for every paper with a DOI; the count appears as plain text beside the Google Scholar link.
// If OpenAlex can't be reached, nothing is shown and the page is unchanged.
(function () {
  var tiles = [].slice.call(document.querySelectorAll(".pub-tile[data-doi]"));
  if (!tiles.length || !window.fetch) return;
  var dois = tiles.map(function (t) {
    return t.getAttribute("data-doi").toLowerCase();
  });
  var url = "https://api.openalex.org/works?filter=doi:" + dois.join("|") + "&select=id,doi,cited_by_count&per-page=50";
  fetch(url)
    .then(function (r) {
      return r.json();
    })
    .then(function (data) {
      var byDoi = {};
      (data.results || []).forEach(function (w) {
        if (w.doi) byDoi[w.doi.replace("https://doi.org/", "").toLowerCase()] = w;
      });
      tiles.forEach(function (tile) {
        var w = byDoi[tile.getAttribute("data-doi").toLowerCase()];
        if (!w || !w.cited_by_count) return;
        var text = tile.querySelector(".pub-tile > [id]") || tile.lastElementChild;
        var badges = tile.querySelector(".badges");
        if (!badges) {
          badges = document.createElement("div");
          badges.className = "badges";
          text.appendChild(badges);
        }
        var span = document.createElement("span");
        span.className = "vb-cites";
        span.title = "Citation count from OpenAlex";
        span.textContent = w.cited_by_count + (w.cited_by_count === 1 ? " citation" : " citations");
        badges.appendChild(span);
      });
      var note = document.getElementById("vb-cites-note");
      if (note) note.hidden = false;
    })
    .catch(function () {});
})();
