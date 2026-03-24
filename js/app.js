// Protect page
if (localStorage.getItem("isLoggedIn") !== "true") {
  window.location.href = "index.html";
}

window.onload = function () {
  loadIssues("all");
};

// Load Issues
function loadIssues(type) {

  showLoader(true);

  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    .then(function(res){ return res.json(); })
    .then(function(data){

      var issues = data.data;
      var filtered = [];

      if (type === "open") {
        filtered = issues.filter(function(i){ return i.status === "open"; });
      }
      else if (type === "closed") {
        filtered = issues.filter(function(i){ return i.status === "closed"; });
      }
      else {
        filtered = issues;
      }

      renderIssues(filtered);
      updateCount(filtered.length);
      setActiveTab(type);
      showLoader(false);

    });
}

// Render Cards (FIXED ICON)
function renderIssues(issues) {

  var container = document.getElementById("issue-container");
  container.innerHTML = "";

  issues.forEach(function(issue){

    var icon = issue.status === "open"
      ? "assets/open-status.png"
      : "assets/closed-status.png";

    var border = issue.status === "open"
      ? "border-green-500"
      : "border-purple-500";

    var div = document.createElement("div");

    div.className = "card bg-base-100 shadow border-t-4 " + border + " hover:shadow-lg cursor-pointer transition";

    div.innerHTML =
      "<div class='card-body'>" +

        "<div class='flex justify-between items-center'>" +

          "<div class='flex items-center gap-2'>" +
            "<img src='" + icon + "' class='w-4 h-4' onerror=\"this.style.display='none'\">" +
            "<span class='capitalize'>" + issue.status + "</span>" +
          "</div>" +

          "<span class='text-xs'>" + issue.createdAt + "</span>" +

        "</div>" +

        "<h2 class='card-title'>" + issue.title + "</h2>" +
        "<p class='text-sm text-gray-500'>" + issue.description + "</p>" +

      "</div>";

    div.onclick = function () {
      loadSingleIssue(issue.id);
    };

    container.appendChild(div);
  });
}

// Single Issue API
function loadSingleIssue(id) {

  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issue/" + id)
    .then(function(res){ return res.json(); })
    .then(function(data){
      showModal(data.data);
    });
}

// Modal (FIXED UI)
function showModal(issue) {

  var icon = issue.status === "open"
    ? "assets/open-status.png"
    : "assets/closed-status.png";

  var content = document.getElementById("modal-content");

  content.innerHTML =

    "<h2 class='text-xl font-bold'>" + issue.title + "</h2>" +

    "<div class='flex items-center gap-2 mt-2 mb-3'>" +
      "<img src='" + icon + "' class='w-4 h-4'>" +
      "<span>" + issue.status + "</span>" +
      "<span class='text-gray-500 text-sm'>• Opened by " + issue.author + "</span>" +
      "<span class='text-gray-400 text-sm'>• " + issue.createdAt + "</span>" +
    "</div>" +

    "<div class='flex gap-2 mb-3'>" +
      "<span class='badge badge-error'>BUG</span>" +
      "<span class='badge badge-warning'>HELP WANTED</span>" +
    "</div>" +

    "<p class='text-gray-600 mb-4'>" + issue.description + "</p>" +

    "<div class='bg-base-200 p-4 rounded flex justify-between'>" +
      "<div>" +
        "<p class='text-sm text-gray-500'>Assignee</p>" +
        "<p class='font-semibold'>" + issue.author + "</p>" +
      "</div>" +

      "<div>" +
        "<p class='text-sm text-gray-500'>Priority</p>" +
        "<span class='badge badge-warning'>" + issue.priority + "</span>" +
      "</div>" +
    "</div>";

  document.getElementById("issue-modal").showModal();
}

// Close Modal
function closeModal() {
  document.getElementById("issue-modal").close();
}

// Search
function handleSearch() {

  var text = document.getElementById("search-input").value;

  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=" + text)
    .then(function(res){ return res.json(); })
    .then(function(data){
      renderIssues(data.data);
      updateCount(data.data.length);
    });
}

// Loader
function showLoader(show) {
  var loader = document.getElementById("loader");

  if (show) loader.classList.remove("hidden");
  else loader.classList.add("hidden");
}

// Active Tab
function setActiveTab(type) {

  document.getElementById("tab-all").classList.remove("btn-active");
  document.getElementById("tab-open").classList.remove("btn-active");
  document.getElementById("tab-closed").classList.remove("btn-active");

  document.getElementById("tab-" + type).classList.add("btn-active");
}

// Count
function updateCount(count) {
  document.getElementById("issue-count").innerText = count + " Issues";
}