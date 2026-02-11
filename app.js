

const avatar = document.getElementById("avatar");
const nombre = document.getElementById("nombre");
const bio = document.getElementById("bio");
const ubicacion = document.getElementById("ubicacion");
const reposContenedor = document.getElementById("repos");
const followersContenedor = document.getElementById("followers");


fetch(`https://api.github.com/users/Alberto2024-code`)
    .then(res => res.json())
    .then(data => {
        avatar.src = data.avatar_url;
        nombre.textContent = data.name || data.login;
        bio.textContent = data.bio || "Sin biografía";
        ubicacion.textContent = data.location || "Ubicación no disponible";
    });


fetch(`https://api.github.com/users/Alberto2024-code/repos?sort=updated&direction=desc&per_page=6&type=owner`)
    .then(res => res.json())
    .then(repos => {
        repos.forEach(repo => {
            const card = document.createElement("div");
            card.classList.add("repo-card");
            card.innerHTML = `
                <h3>${repo.name}</h3>
                <p>${repo.description || "Sin descripción"}</p>
                <a href="${repo.html_url}" target="_blank">Ver repositorio</a>
            `;
            reposContenedor.appendChild(card);
        });
    });


fetch(`https://api.github.com/users/Alberto2024-code/followers?per_page=5`)
    .then(res => res.json())
    .then(followers => {
        followers.forEach(follower => {
            const img = document.createElement("img");
            img.src = follower.avatar_url;
            img.title = follower.login;
            img.classList.add("follower-avatar");
            followersContenedor.appendChild(img);
        });
    });
