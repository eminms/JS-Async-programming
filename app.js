document.getElementsByClassName("addUserBtn").addEventListener("click", async () => {
    const userName = document.getElementsByClassName("userName").value;
    const age = document.getElementsByClassName("age").value;
    const email = document.getElementsByClassName("email").value;
    const password = document.getElementsByClassName("password").value;

    if (!userName || !age || !email || !password) {
        return alert( "Bos input gönderile bilmez");
    }

    if (age < 12) {
        return alert( "Yas 12-den kiçik ola bilmez!");
    }

    await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName, age, email, password })
    });

    alert( "User əlavə olundu!");

    getUsers();
});


async function getUsers() {
    const res = await fetch("http://localhost:3000/users");
    const data = await res.json();

    const container = document.getElementById("usersList");
    container.innerHTML = "";

    data.forEach(user => {
        container.innerHTML += `
            <div class="card">
                <h3>${user.userName}</h3>
                <p>Age: ${user.age}</p>
                <p>Email: ${user.email}</p>
            </div>
        `;
    });
}

getUsers();



document.getElementsByClassName("addPostBtn").addEventListener("click", async () => {
    const title = document.getElementsByClassName("title").value;
    const description = document.getElementsByClassName("description").value;
    const image = document.getElementsByClassName("image").value;

    if (!title || !description || !image) {
        return alert( "Boş input gönderile bilmez!");
    }

    await fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, image })
    });

    alert( "Post elave olundu!");

    getPosts();
});



async function getPosts() {
    const res = await fetch("http://localhost:3000/posts");
    const data = await res.json();

    const container = document.getElementById("postsList");
    container.innerHTML = "";

    data.forEach(post => {
        container.innerHTML += `
            <div class="card">
                <img src="${post.image}">
                <h3>${post.title}</h3>
                <p>${post.description}</p>
            </div>
        `;
    });
}

getPosts();