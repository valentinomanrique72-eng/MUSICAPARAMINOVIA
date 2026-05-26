const songs = document.querySelectorAll(".song");
const audioPlayer = document.getElementById("audioPlayer");

let currentSong = null;

// Click en cada canción
songs.forEach(song => {
  song.addEventListener("click", () => {

    // Quitar activo de todas
    songs.forEach(s => s.classList.remove("active"));

    // Activar la seleccionada
    song.classList.add("active");

    // Obtener archivo de audio
    const music = song.getAttribute("data-song");

    // Si es la misma canción, no recargar
    if (currentSong === music) {
      audioPlayer.currentTime = 0;
      audioPlayer.play();
      return;
    }

    currentSong = music;

    // Cambiar fuente
    audioPlayer.src = music;

    // Intentar reproducir
    audioPlayer.play()
      .then(() => {
        console.log("Reproduciendo:", music);
      })
      .catch(err => {
        console.log("Error al reproducir audio:", err);
        alert("No se pudo reproducir la música 💔 revisa el archivo");
      });
  });
});


// 💖 Corazones animados
const heartsContainer = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (Math.random() * 20 + 10) + "px";
  heart.style.animationDuration = (Math.random() * 3 + 3) + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 400);