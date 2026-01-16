let reports = JSON.parse(localStorage.getItem("reports")) || [];

/* LOGIN */
function login() {
  let u = user.value;
  let p = pass.value;

  if (u === "admin" && p === "admin") {
    window.location = "admin.html";
  } else if (u && p) {
    window.location = "dashboard.html";
  } else {
    msg.innerText = "Invalid login";
  }
}

/* REPORT ITEM */
function reportItem() {
  if (!item.value || !place.value || !contact.value) {
    alert("Fill all fields");
    return;
  }

  let file = document.getElementById("image").files[0];

  if (file) {
    let reader = new FileReader();
    reader.onload = function () {
      saveReport(reader.result);
    };
    reader.readAsDataURL(file);
  } else {
    saveReport(null);
  }
}
function saveReport(imageData) {
  reports.push({
    item: item.value,
    place: place.value,
    contact: contact.value,
    type: type.value,
    image: imageData,
    verified: false
  });

  localStorage.setItem("reports", JSON.stringify(reports));

  item.value = place.value = contact.value = "";
  image.value = "";

  showReports();
}

if (!localStorage.getItem("isLoggedIn")) {
  window.location.href = "index.html";
}

/* SHOW REPORTS */
function showReports() {
  let list = document.getElementById("list");
  let missing = document.getElementById("missingList");

  if (list) list.innerHTML = "";
  if (missing) missing.innerHTML = "";

  reports.forEach(r => {
    let typeClass = r.type === "Lost" ? "lost" : "found";
    let statusClass = r.verified ? "verified" : "pending";

    let imageHTML = r.image
      ? `<img src="${r.image}" class="item-image">`
      : "";

    let html = `
      <li>
        <div class="item-left">
          ${imageHTML}
          <div>
            <span class="badge ${typeClass}">${r.type}</span><br>
            <strong>${r.item}</strong><br>
<small>${r.place}</small><br>
<small><b>Contact:</b> ${r.contact}</small>

          </div>
        </div>
        <span class="badge ${statusClass}">
          ${r.verified ? "Verified" : "Pending"}
        </span>
      </li>
    `;

    if (list) list.innerHTML += html;
    if (missing && r.type === "Lost" && !r.verified)
      missing.innerHTML += html;
  });
}


/* ADMIN VIEW */
function adminView() {
  let adminList = document.getElementById("adminList");
  if (!adminList) return;

  adminList.innerHTML = "";

  reports.forEach((r, i) => {
    let imageHTML = r.image
      ? `<img src="${r.image}" class="item-image">`
      : "";

    adminList.innerHTML += `
      <li class="admin-item">
        <div class="item-left">
          ${imageHTML}
  <strong>${r.item}</strong><br>
  <small>${r.place}</small><br>
  <small><b>Contact:</b> ${r.contact}</small>

        </div>

        <div class="admin-actions">
          <button onclick="verify(${i})">Verify</button>
          <button onclick="deleteReport(${i})">Delete</button>
        </div>
      </li>
    `;
  });
}

/* VERIFY */
function verify(i) {
  reports.splice(i, 1);          // 🔥 REMOVE item
  localStorage.setItem("reports", JSON.stringify(reports));
  adminView();                   // refresh admin list
  showReports();                 // refresh user list
}

/* AUTO LOAD */
showReports();
adminView();
function logout() {
  localStorage.removeItem("isLoggedIn");
  alert("Logged out successfully");
  window.location.href = "index.html";
}
localStorage.setItem("isLoggedIn", "true");
function logout() {
  alert("Logged out successfully!");
  window.location.href = "index.html"; // login page
}
const form = document.getElementById("reportForm");
const itemsList = document.getElementById("itemsList");

function displayItems() {
  itemsList.innerHTML = "";
  const items = JSON.parse(localStorage.getItem("items")) || [];

  items.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "item-card";

    div.innerHTML = `
      <h3>${item.name}</h3>
      <p><b>Type:</b> ${item.type}</p>
      <p><b>Location:</b> ${item.location}</p>
      <p><b>Contact:</b> ${item.contact}</p>
      <p>Status: ${item.status}</p>
      ${item.image ? `<img src="${item.image}" width="120">` : ""}
    `;

    itemsList.appendChild(div);
  });
}

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const imageInput = document.getElementById("image");

    const item = {
      name: document.getElementById("item").value,
      location: document.getElementById("location").value,
      contact: document.getElementById("contact").value,
      type: document.getElementById("type").value,
      image: imageInput.files[0]
        ? URL.createObjectURL(imageInput.files[0])
        : "",
      status: "Pending"
    };

    const items = JSON.parse(localStorage.getItem("items")) || [];
    items.push(item);
    localStorage.setItem("items", JSON.stringify(items));

    form.reset();
    displayItems();
  });
}

displayItems();
const adminItems = document.getElementById("adminItems");

if (adminItems) {
  const items = JSON.parse(localStorage.getItem("items")) || [];

  adminItems.innerHTML = items.map(item => `
    <div class="card">
      <img src="${item.image}" width="120">
      <h3>${item.name}</h3>
      <p>${item.location}</p>
      <p>${item.contact}</p>
      <p>Status: ${item.status}</p>
    </div>
  `).join("");
}

