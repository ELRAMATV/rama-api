let teamsList = document.getElementById("teams-list");
let teamDetails = document.getElementById("team-details");

if (teamsList) {
  let teamName = document.getElementById("team-name");
  let teamPosition = document.getElementById("team-position");
  let showPlayersBtn = document.getElementById("show-players-btn");
  let playersList = document.getElementById("players-list");

  equipos.forEach(equipo => {
    let btn = document.createElement("button");
    btn.textContent = equipo.nombre;
    btn.classList.add("team-button");
    btn.addEventListener("click", () => mostrarDetalles(equipo));
    teamsList.appendChild(btn);
  });

  function mostrarDetalles(equipo) {
    teamName.textContent = equipo.nombre;
    teamPosition.textContent = equipo.posicion;
    teamDetails.classList.remove("hidden");
    playersList.innerHTML = "";
    playersList.classList.add("hidden");

    showPlayersBtn.onclick = () => {
      playersList.innerHTML = "";
      equipo.jugadores.forEach(jugador => {
        const li = document.createElement("li");
        li.textContent = jugador;
        playersList.appendChild(li);
      });
      playersList.classList.remove("hidden");
    };
  }
}
