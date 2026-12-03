const navButton = document.querySelector('#ham-btn');
const navLinks = document.querySelector('#nav-bar');

navButton.addEventListener('click', () => {
    navButton.classList.toggle('show');
    navLinks.classList.toggle('show');
});

const today = new Date()
document.getElementById("currentyear").textContent = today.getFullYear()
document.getElementById("lastmodified").textContent = document.lastModified



const formcheck = document.querySelector("#join-form");
const checkboxes = document.querySelectorAll(".checkbox input[type='checkbox']");
checkboxes[0].setCustomValidity("Please select at least one option.");
for (const checkbox of checkboxes) {
        checkbox.addEventListener("change", () => {
            let check = false;
            for (const checkbox of checkboxes) {
                if (checkbox.checked) {
                    check = true
                }
            }
            if (check === true) {
                checkboxes[0].setCustomValidity("");
            } else {
                checkboxes[0].setCustomValidity("Please select at least one option.");
            }
        });
}

import { getTimestamp } from "./join-utils.mjs";

formcheck.addEventListener('submit', () => {
    const datetime = document.querySelector("#datetime");
    datetime.value = getTimestamp();
});

const ltestLink = document.querySelector('a[href="#ltest-modal"]');
const ltestModal = document.querySelector('#ltest-modal');
const mtestLink = document.querySelector('a[href="#mtest-modal"]');
const mtestModal = document.querySelector('#mtest-modal');
const htestLink = document.querySelector('a[href="#htest-modal"]');
const htestModal = document.querySelector('#htest-modal');
const lgameLink = document.querySelector('a[href="#lgame-modal"]');
const lgameModal = document.querySelector('#lgame-modal');
const hgameLink = document.querySelector('a[href="#hgame-modal"]');
const hgameModal = document.querySelector('#hgame-modal');

const closeModal = document.querySelectorAll('.close-modal');
closeModal.forEach((button) => {
    button.addEventListener('click', () => {
        const dialog = button.closest('dialog');
        dialog.close();
    });
});

ltestLink.addEventListener('click', (event) => {
    event.preventDefault();
    ltestModal.showModal();
});

mtestLink.addEventListener('click', (event) => {
    event.preventDefault();
    mtestModal.showModal();
});

htestLink.addEventListener('click', (event) => {
    event.preventDefault();
    htestModal.showModal();
});

lgameLink.addEventListener('click', (event) => {
    event.preventDefault();
    lgameModal.showModal();
});

hgameLink.addEventListener('click', (event) => {
    event.preventDefault();
    hgameModal.showModal();
});
