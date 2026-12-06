const usersContainer = document.getElementById("usersContainer");
const apiMessage = document.getElementById("apiMessage");

async function getUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        // Memeriksa status respons
        if (!response.ok) {
            throw new Error("Gagal mengambil data");
        }

        // Mengubah JSON menjadi JavaScript
        const users = await response.json();

        // Mengambil minimal 6 data
        const sixUsers = users.slice(0, 6);

        apiMessage.textContent = "Berhasil memuat data pengguna!";

        // Membuat kartu secara dinamis
        sixUsers.forEach(user => {
            const card = document.createElement("div");
            card.className = "user-card";

            const name = document.createElement("h3");
            name.textContent = user.name;

            const email = document.createElement("p");
            email.textContent = "Email: " + user.email;

            const company = document.createElement("p");
            company.textContent = "Perusahaan: " + user.company.name;

            card.appendChild(name);
            card.appendChild(email);
            card.appendChild(company);

            usersContainer.appendChild(card);
        });

    } catch (error) {
        apiMessage.textContent = "Maaf, data gagal dimuat";
        console.error(error);
    }
}

// Menjalankan fungsi
getUsers();