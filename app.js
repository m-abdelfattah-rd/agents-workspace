(function () {
  var URL = "https://raw.githubusercontent.com/m-abdelfattah-rd/agents-workspace/main/tasks/STATUS.md";
  var stateEl = document.getElementById("state");
  var box = document.getElementById("tasks");
  function cells(line) {
    return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return c.trim(); });
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  fetch(URL, { cache: "no-store" }).then(function (r) {
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.text();
  }).then(function (text) {
    var rows = text.split("\n").filter(function (l) { return l.trim().charAt(0) === "|"; });
    var data = rows.slice(2).map(cells).filter(function (c) { return c[0] && !/^-+$/.test(c[0]); });
    box.textContent = "";
    if (!data.length) { stateEl.textContent = "No open tasks yet."; return; }
    stateEl.textContent = data.length + " task" + (data.length === 1 ? "" : "s");
    data.forEach(function (c) {
      var t = el("div", "task");
      var top = el("div", "row");
      top.appendChild(el("span", "id", c[0] + "  " + (c[1] || "")));
      top.appendChild(el("span", "badge", c[4] || "unknown"));
      t.appendChild(top);
      t.appendChild(el("div", "meta", "Owner: " + (c[2] || "-") + "  Reviewer: " + (c[3] || "-") + "  Updated: " + (c[5] || "-")));
      if (c[6]) t.appendChild(el("div", "meta", "Evidence: " + c[6]));
      box.appendChild(t);
    });
  }).catch(function (e) {
    stateEl.textContent = "Could not load tasks (" + e.message + ").";
  });
})();
