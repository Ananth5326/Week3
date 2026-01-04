document.addEventListener("DOMContentLoaded", () => {
    fetchUserData();
});

function fetchUserData() {
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(users => displayUsers(users))
        .catch(error => console.error("API Error:", error));
}

function displayUsers(users) {
    const userContainer = document.getElementById("users");
    userContainer.innerHTML = "";

    users.forEach(user => {
        const userCard = document.createElement("div");
        userCard.classList.add("card");

        userCard.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>City:</strong> ${user.address.city}</p>
        `;

        userContainer.appendChild(userCard);
    });
}
