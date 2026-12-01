const navButton = document.querySelector('#ham-btn');
const navLinks = document.querySelector('#nav-bar');

navButton.addEventListener('click', () => {
    navButton.classList.toggle('show');
    navLinks.classList.toggle('show');
});

const today = new Date()
document.getElementById("currentyear").textContent = today.getFullYear()
document.getElementById("lastmodified").textContent = document.lastModified
const myAPI = "56c8c26487be4704b25bd34d9a0635a7";

const url = `https://api.rawg.io/api/games?key=${myAPI}`;
const gameContainer = document.querySelector("#game-info");
async function getGame() {
    try {
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            const randIndex = Math.floor(Math.random() * data.results.length);
            const featuredGame = data.results[randIndex];
            console.log(featuredGame);
            const game = `https://api.rawg.io/api/games/${featuredGame.id}?key=${myAPI}`;
            console.log(game);
            const gameResponse = await fetch(game);
            if (gameResponse.ok) {
                const gameData = await gameResponse.json();
                console.log(gameData);
                const card = document.createElement("article");
                const genreNames = gameData.genres.map((genre) => {
                    return genre.name;
                });
                const gameName = document.createElement("h3");
                const gameDescrp = document.createElement("p");
                const gameRelease = document.createElement("p");
                const gameGenres = document.createElement("p");
                const gamePlaytime = document.createElement("p");
                gameName.textContent = gameData.name;
                gameDescrp.textContent = gameData.description_raw;
                gameRelease.textContent = `Released: ${gameData.released}`;
                gameGenres.textContent = `Genres: ${genreNames.join(", ")}`;
                gamePlaytime.textContent = `Total Playtime: ${gameData.playtime} Hours`;
                card.appendChild(gameName);
                card.appendChild(gameDescrp);
                card.appendChild(gameRelease);
                card.appendChild(gameGenres);
                card.appendChild(gamePlaytime);
                gameContainer.appendChild(card);
            } else {
                throw new Error(await gameResponse.text());
            }
            
        } else {
            throw new Error(await response.text());
        }
    } catch (error) {
        console.log(error);
    }
    
}

getGame();

const gameSpotlight = document.querySelector(".spotlight");
async function spotlightGames() {
    const response = await fetch("data/gamelist.json");
    const data = await response.json();
    const games = data.games;
    const fixedGames = games.filter(game => game.isFixed === "Yes");
    const randIndex = Math.floor(Math.random() * fixedGames.length);
    const firstGame = fixedGames[randIndex];
    const remainingGames = fixedGames.filter(game => game.gameName !== firstGame.gameName);
    const secondRand = Math.floor(Math.random() * remainingGames.length);
    const secondGame = remainingGames[secondRand];
    const spotlightGames = [firstGame, secondGame];
    console.log(spotlightGames);
    for (const currentGame of spotlightGames) {
        const card = document.createElement("article");
        const gameImg = document.createElement("img");
        const gameName = document.createElement("h3");
        const gameErr = document.createElement("p");
        const gameErrDescrp = document.createElement("p");
        const gameDev = document.createElement("p");
        gameImg.setAttribute("src", currentGame.gameImage);
        gameImg.setAttribute("alt", currentGame.gameName);
        gameImg.setAttribute("loading", "lazy");
        gameName.textContent = currentGame.gameName;
        gameErr.textContent = `Error Type: ${currentGame.gameError}`;
        gameErrDescrp.textContent = currentGame.gameErrDescrip;
        gameDev.textContent = `Developer: ${currentGame.gameDev}`;
        card.appendChild(gameImg);
        card.appendChild(gameName);
        card.appendChild(gameErr);
        card.appendChild(gameErrDescrp);
        card.appendChild(gameDev);
        gameSpotlight.appendChild(card);
    }
}

spotlightGames();