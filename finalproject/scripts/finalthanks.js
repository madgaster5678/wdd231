const navButton = document.querySelector('#ham-btn');
const navLinks = document.querySelector('#nav-bar');

navButton.addEventListener('click', () => {
    navButton.classList.toggle('show');
    navLinks.classList.toggle('show');
});

const today = new Date()
document.getElementById("currentyear").textContent = today.getFullYear()
document.getElementById("lastmodified").textContent = document.lastModified

const params = new URLSearchParams(window.location.search);
const testers = params.getAll('tester');
const develops = params.getAll('develop');
let testerNames = "";
let developNames = "";

for (const tester of testers) {
    if (tester === 'ltest') {
        testerNames += "Low-Level Game Tester, "
    } else if (tester === 'mtest') {
        testerNames += "Medium-Level Game Tester, "
    } else if (tester === 'htest') {
        testerNames += "High-Level Game Tester, "
    }
}

for (const develop of develops) {
    if (develop === 'lgame') {
        developNames += "Low-Level Bug Test, "
    } else if (develop === 'hgame') {
        developNames += "High-Level Bug Test, "
    }
}

localStorage.setItem("username", params.get('username'));
const savedUser = localStorage.getItem("username");

document.querySelector('.thanks').innerHTML = `
<h1>Here is What you submitted</h1>
<p>Welcome Back, ${savedUser}</p>
<p>Your Name: ${params.get('fname')} ${params.get('lname')}</p>
<p>Your Email: ${params.get('email')}</p>
<p>Your Username: ${params.get('username')}</p>
<p>Your Phone: ${params.get('phone')}</p>
<p>Reason: ${params.get('reason')}</p>
<p>Time Submitted: ${params.get('timestamp')}</p>
<p>How you Decided to join: ${testerNames} ${developNames}</p>`;
