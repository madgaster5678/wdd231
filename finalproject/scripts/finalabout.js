const navButton = document.querySelector('#ham-btn');
const navLinks = document.querySelector('#nav-bar');

navButton.addEventListener('click', () => {
    navButton.classList.toggle('show');
    navLinks.classList.toggle('show');
});

const today = new Date()
document.getElementById("currentyear").textContent = today.getFullYear()
document.getElementById("lastmodified").textContent = document.lastModified

const cardContainer = document.querySelector("#cards");
async function getGames() {
    try {
        const response = await fetch("data/gamelist.json");
        const data = await response.json();
        const games = data.games;
        games.forEach(game => {
            const card = document.createElement("article");
            const gameImg = document.createElement("img");
            const gameName = document.createElement("h3");
            const gameDevel = document.createElement("p");
            const gameTest = document.createElement("p");
            const gameErr = document.createElement("p");
            const gameErrdescrp = document.createElement("p");
            const gameFixed = document.createElement("p");
            gameImg.setAttribute("src", game.gameImage);
            gameImg.setAttribute("alt", game.gameName);
            gameImg.setAttribute("loading", "lazy");
            gameName.textContent = game.gameName;
            gameDevel.textContent = `Developer: ${game.gameDev}`;
            gameTest.textContent = `Main Tester: ${game.gameTester}`;
            gameErr.textContent = `Error Type: ${game.gameError}`;
            gameErrdescrp.textContent = `Description of Error: ${game.gameErrDescrip}`;
            gameFixed.textContent = `Is Error Fixed: ${game.isFixed}`;
            card.appendChild(gameImg);
            card.appendChild(gameName);
            card.appendChild(gameDevel);
            card.appendChild(gameTest);
            card.appendChild(gameErr);
            card.appendChild(gameErrdescrp);
            card.appendChild(gameFixed);
            cardContainer.appendChild(card);
        });
    } catch (error) {
        console.log(error);
    }
}

getGames();