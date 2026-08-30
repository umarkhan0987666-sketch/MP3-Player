const audioPlayer = document.getElementById("audioPlayer");

const playButton = document.getElementById("playButton");

const previousButton = document.getElementById("previousButton");

const nextButton = document.getElementById("nextButton");

const progressBar = document.getElementById("progressBar");

const volumeControl = document.getElementById("volumeControl");

const songTitle = document.getElementById("songTitle");

const artist = document.getElementById("artist");

const currentTime = document.getElementById("currentTime");

const duration = document.getElementById("duration");

const playlistContainer = document.getElementById("playlistContainer");

const disc = document.querySelector(".disc");


/* SONGS */

const songs = [
    {
        title: "Midnight Dreams",
        artist: "Alex Rivers",
        duration: "3:45",
        file: "music/song1.mp3"
    },
    {
        title: "Neon Lights",
        artist: "Ryan Cole",
        duration: "4:12",
        file: "music/song2.mp3"
    },
    {
        title: "Lost in the City",
        artist: "Daniel Blake",
        duration: "3:28",
        file: "music/song3.mp3"
    }
];

let currentSong = 0;


/* LOAD SONG */

function loadSong(index) {

    currentSong = index;

    const song = songs[currentSong];

    songTitle.textContent = song.title;

    artist.textContent = song.artist;

    audioPlayer.src = song.file;

    progressBar.value = 0;

    currentTime.textContent = "0:00";

    duration.textContent = song.duration;

    displayPlaylist();
}


/* PLAY */

function playSong() {

    audioPlayer.play()
        .then(function() {

            playButton.textContent = "⏸";

            disc.classList.add("playing");

        })
        .catch(function() {

            alert(
                "Music file not found. Put your MP3 files inside the music folder."
            );

        });

}


/* PAUSE */

function pauseSong() {

    audioPlayer.pause();

    playButton.textContent = "▶";

    disc.classList.remove("playing");
}


/* PLAY / PAUSE */

playButton.addEventListener("click", function() {

    if (audioPlayer.paused) {

        playSong();

    } else {

        pauseSong();

    }

});


/* NEXT */

nextButton.addEventListener("click", function() {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);

    playSong();

});


/* PREVIOUS */

previousButton.addEventListener("click", function() {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);

    playSong();

});


/* PROGRESS */

audioPlayer.addEventListener("timeupdate", function() {

    if (audioPlayer.duration) {

        const progress =
            (audioPlayer.currentTime /
            audioPlayer.duration) * 100;

        progressBar.value = progress;

        currentTime.textContent =
            formatTime(audioPlayer.currentTime);

    }

});


/* DURATION */

audioPlayer.addEventListener("loadedmetadata", function() {

    duration.textContent =
        formatTime(audioPlayer.duration);

});


/* CHANGE PROGRESS */

progressBar.addEventListener("input", function() {

    if (audioPlayer.duration) {

        audioPlayer.currentTime =
            (progressBar.value / 100) *
            audioPlayer.duration;

    }

});


/* VOLUME */

volumeControl.addEventListener("input", function() {

    audioPlayer.volume = volumeControl.value;

});


/* AUTO NEXT */

audioPlayer.addEventListener("ended", function() {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);

    playSong();

});


/* FORMAT TIME */

function formatTime(seconds) {

    if (isNaN(seconds)) {
        return "0:00";
    }

    const minutes =
        Math.floor(seconds / 60);

    const secondsLeft =
        Math.floor(seconds % 60);

    return minutes + ":" +
        (secondsLeft < 10 ? "0" : "") +
        secondsLeft;

}


/* DISPLAY PLAYLIST */

function displayPlaylist() {

    playlistContainer.innerHTML = "";

    songs.forEach(function(song, index) {

        const item =
            document.createElement("div");

        item.className = "song-item";

        if (index === currentSong) {
            item.classList.add("active");
        }


        item.innerHTML = `

            <div class="song-info">

                <div class="song-number">
                    ${index + 1}
                </div>

                <div>

                    <div class="song-name">
                        ${song.title}
                    </div>

                    <div class="song-artist">
                        ${song.artist}
                    </div>

                </div>

            </div>

            <div class="song-duration">
                ${song.duration}
            </div>

        `;


        item.addEventListener("click", function() {

            loadSong(index);

            playSong();

        });


        playlistContainer.appendChild(item);

    });

}


/* START */

loadSong(0);

audioPlayer.volume = 1;