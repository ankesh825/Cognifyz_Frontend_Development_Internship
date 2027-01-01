const API_BASE_URL = "https://jsonplaceholder.typicode.com";

const loadUsersBtn = document.getElementById("loadUsersBtn");
const loadPostsBtn = document.getElementById("loadPostsBtn");
const statusBox = document.getElementById("statusBox");
const resultsGrid = document.getElementById("resultsGrid");

function setLoadingState(isLoading, message = "") {
    loadUsersBtn.disabled = isLoading;
    loadPostsBtn.disabled = isLoading;

    if (isLoading) {
        statusBox.hidden = false;
        statusBox.className = "status-box status-loading";
        statusBox.textContent = message;
    } else {
        statusBox.hidden = true;
        statusBox.textContent = "";
    }
}

function showErrorState(message) {
    statusBox.hidden = false;
    statusBox.className = "status-box status-error";
    statusBox.textContent = message;
}

function createTextParagraph(label, value) {
    const p = document.createElement("p");
    if (label) {
        const strong = document.createElement("strong");
        strong.textContent = label + ": ";
        p.appendChild(strong);
    }
    p.appendChild(document.createTextNode(value));
    return p;
}

function renderUsers(users) {
    resultsGrid.innerHTML = "";

    users.forEach(function (user) {
        const card = document.createElement("article");
        card.className = "data-card";

        const title = document.createElement("h2");
        title.textContent = user.name;

        card.appendChild(title);
        card.appendChild(createTextParagraph("Username", "@" + user.username));
        card.appendChild(createTextParagraph("Email", user.email));
        card.appendChild(createTextParagraph("City", user.address.city));
        card.appendChild(createTextParagraph("Company", user.company.name));

        resultsGrid.appendChild(card);
    });
}

function renderPosts(posts) {
    resultsGrid.innerHTML = "";

    posts.forEach(function (post) {
        const card = document.createElement("article");
        card.className = "data-card";

        const title = document.createElement("h2");
        title.textContent = post.title;

        const body = document.createElement("p");
        body.textContent = post.body;

        const badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = "Post #" + post.id;

        card.appendChild(title);
        card.appendChild(body);
        card.appendChild(badge);

        resultsGrid.appendChild(card);
    });
}

async function fetchAndDisplay(endpoint, loadingLabel, renderFn) {
    setLoadingState(true, loadingLabel);
    resultsGrid.innerHTML = "";

    try {
        const response = await fetch(API_BASE_URL + endpoint);
        if (!response.ok) {
            throw new Error("Server returned status " + response.status);
        }

        const data = await response.json();
        setLoadingState(false);
        renderFn(data);
    } catch (error) {
        setLoadingState(false);
        showErrorState("Could not load data from the API (" + error.message + "). Please check your internet connection and try again.");
    }
}

loadUsersBtn.addEventListener("click", function () {
    fetchAndDisplay("/users", "Loading users from JSONPlaceholder...", renderUsers);
});

loadPostsBtn.addEventListener("click", function () {
    fetchAndDisplay("/posts?_limit=6", "Loading posts from JSONPlaceholder...", renderPosts);
});

document.addEventListener("DOMContentLoaded", function () {
    fetchAndDisplay("/users", "Loading users from JSONPlaceholder...", renderUsers);
});
