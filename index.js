// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2510-PUPPIES/players"; // Make sure to change this!
const API = BASE + COHORT;

const state = {
  users: [],
};
const getPuppies = async () => {
  const response = await fetch(
    `https://fsa-puppy-bowl.herokuapp.com/api/2510/players`
  );
  const players = await response.json();
  state.users = players.data.players;
};

const rendorPlayers = () => {
  const main = document.getElementById(`app`);
  const ul = document.createElement(`ul`);
  
  state.users.forEach((user) => {
    const li = document.createElement(`li`);
    li.innerText=user.name;
    ul.append(li)
  });
  main.append(ul);
  console.log(state.users);
};

const init = async () => {
  await getPuppies();
  rendorPlayers();
};
init();  
// console.log(state.users);

//create a li for each player
// put the Li in the UL

// const h1= document.createElement(`h1`);
//   h1.textContent= "PUPPY BOWL!";
//   myApp.append(h1);
// const h2 =document.createElement(`h2`);
//   h2.textContent= "Select a puppy for more information!";
//   myApp.append(h2);
