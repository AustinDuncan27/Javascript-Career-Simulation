// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2510-PUPPIES/players"; // Make sure to change this!
const API = BASE + COHORT;
const main = document.querySelector(`main`);
const state = {
  users: [],
  usersDetails: [],
};
const getPuppies = async () => {
  const response = await fetch(
    `https://fsa-puppy-bowl.herokuapp.com/api/2510/players`
  );
  const players = await response.json();
  state.users = players.data.players;
};

const rendorPlayers = () => {
  const ul = document.createElement(`ul`);
  const h1 = document.createElement(`h1`);
  h1.textContent = "PUPPY BOWL!";
  main.append(h1);
  const h2 = document.createElement(`h2`);
  h2.textContent = "Select a puppy for more information!";
  main.append(h2);

  state.users.forEach((user) => {
    const li = document.createElement(`li`);
    li.innerText = user.name;
    li.addEventListener("click", () => {
      state.usersDetails = user;
      renderPlayerDetails();
    });

    ul.append(li);
  });
  main.append(ul);
  console.log(state.users);
};
const renderPlayerDetails = () => {
  main.innerHtml = ` `;
  const html = `
  <h1>PUPPY BOWL!</h1>
  <img src="${state.usersDetails.imageUrl}" />
  <h3>${state.usersDetails.name}</h3>
  <h3>${state.usersDetails.id}</h3>
  <h3>${state.usersDetails.breed}</h3>
  <h3>${state.usersDetails.teamId}</h3>
  <h3>${state.usersDetails.status}</h3>
  <button>Remove</button>
  <button>Back</button>
  `;
  main.innerHTML= html;
};
const init = async () => {
  await getPuppies();
  rendorPlayers();
};
init();
// console.log(state.users);

//create a li for each player
// put the Li in the UL
