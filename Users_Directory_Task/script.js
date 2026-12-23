const usersContainer = document.getElementById("usersContainer");
const message = document.getElementById("message");
const searchInput = document.getElementById("searchInput");
const reloadBtn = document.getElementById("reloadBtn");
const userCount = document.getElementById("userCount");

let users = [];

async function getUsers() {
    message.textContent = "Loading users...";
    message.className = "message";
    usersContainer.innerHTML = "";
    userCount.textContent = "Total users: 0";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Something went wrong. Please try again.");
        }

        users = await response.json();
        displayUsers(users);
    } catch (error) {
        message.textContent = "Could not load users. Please check your connection and try again.";
        message.className = "message error";
    }
}

function displayUsers(usersList) {
    usersContainer.innerHTML = "";
    userCount.textContent = `Total users: ${usersList.length}`;

    if (usersList.length === 0) {
        message.textContent = "No users found.";
        message.className = "message";
        return;
    }

    message.textContent = "";

    usersList.forEach(user => {
        const card = document.createElement("div");
        card.className = "user-card";

        card.innerHTML = `
            <h2>${user.name}</h2>
            <p><span>Email:</span> ${user.email}</p>
            <p><span>Username:</span> ${user.username}</p>
            <p><span>Phone:</span> ${user.phone}</p>
            <p><span>City:</span> ${user.address.city}</p>
        `;

        usersContainer.appendChild(card);
    });
}

searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchValue)
    );

    displayUsers(filteredUsers);
});

reloadBtn.addEventListener("click", () => {
    searchInput.value = "";
    getUsers();
});

getUsers();
