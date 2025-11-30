// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2510-PUPPIES/players"; // Make sure to change this!
const API = BASE + COHORT;
const main = document.querySelector(`main`);

const state = {
  users: [],
  usersDetails: [],
  usersForm: [],
};
const getPuppies = async () => {
  const response = await fetch(
    `https://fsa-puppy-bowl.herokuapp.com/api/2510/players`
  );
  const players = await response.json();
  state.users = players.data.players;
};

const renderPlayers = () => {
  main.innerHTML = ` `;
  const ul = document.createElement(`ul`);
  ul.style["list-style"]="none"
  const h1 = document.createElement(`h1`);
  h1.textContent = "PUPPY BOWL!";
  main.append(h1);
  const h2 = document.createElement(`h2`);
  h2.textContent = "Select a puppy for more information!";
  main.append(h2);

  state.users.forEach((user) => {
    const li = document.createElement(`li`);
    li.innerHTML=`
    <img src="${user.imageUrl}" width="96" />
    <span>${user.name}</span>
    `
    li.addEventListener("click", () => {
      state.usersDetails = user;
      renderPlayerDetails();
    });
    
    ul.append(li);
  });
  main.append(ul);
  console.log(state.users);
  const button = document.createElement("button");
  button.textContent = "Invite a puppy!";
  main.append(button);
  button.addEventListener("click", (form) => {
    state.usersForm = form;
    invitePuppy();
  });
};
const invitePuppy = () => {
  const html = `
  <h1>PUPPY BOWL!</h1>
  <h2>We are always looking for more puppies to join us! Please fill out the form below, and invite your puppy to compete!</h2>
  <form>
    <input type="text" placeholder="Breed"></input>
    <input type="text" placeholder="Name"></input>
    <input type="text" placeholder="Image Url"></input>
    <input type="text" placeholder="Status"></input>
    <input type="text" placeholder="Team ID"></input>
    <button id="invite">Invite puppy!</button>
    <button id="back2">Back</button>
  </form>
  `;
  main.innerHTML = html;
  const form = document.querySelector("form");
  form.addEventListener("submit", async(event) => {
    event.preventDefault();
    const inputsNodeList = document.querySelectorAll('input');
    const inputArray = [...inputsNodeList];
    console.log(inputArray)
    const inputObj= {
      name: inputArray[1].value,
      breed: inputArray[0].value,
      status: inputArray[3].value,
      imageUrl: inputArray[2].value,
      teamId:Number(inputArray[4].value),
    };
    const response= await fetch('https://fsa-puppy-bowl.herokuapp.com/api/2510/players', {
      method: `POST`,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(inputObj)
    });
    const res= await response.json();
    console.log(res.data)
    state.users.push(res.data.newPlayer)
  });
  // console.log(x)
  const back = document.getElementById("back2");
  back.addEventListener("click", () => {
    renderPlayers();
  });
  // });
};
const renderPlayerDetails = () => {
  main.innerHtml = ` `;
  const html = `
  <h1>PUPPY BOWL!</h1>
  <img src="${state.usersDetails.imageUrl}" />
  <h3>${state.usersDetails.name}</h3>
  <h3 id="playerID">${state.usersDetails.id}</h3>
  <h3>${state.usersDetails.breed}</h3>
  <h3>${state.usersDetails.teamId}</h3>
  <h3>${state.usersDetails.status}</h3>
  <button id= "remove">Remove</button>
  <button id= "back-button">Back</button>
  `;

  main.innerHTML = html;
  const back = document.getElementById("back-button");
  back.addEventListener("click", () => {
    renderPlayers();
  });
  const remove= document.getElementById("remove");
  remove.addEventListener("click", async() => {
    const id= document.getElementById("playerID").innerText
    const response= await fetch(`https://fsa-puppy-bowl.herokuapp.com/api/2510/players/${id}`,{
      method: 'DELETE'
    });
    const res= await response.json();
    const indexToRemove= state.users.findIndex((player)=> {
      player.id=== id;
    })
    state.users.splice(indexToRemove)
    state.userDetails={};
    // location.reload();
    main.innerHTML=`<h1>PUPPY BOWL!</h1>
    <p>Deleted player! No active player selected!</p>
  <button id= "back-button">Back</button>
  `;
document.querySelector('button').addEventListener("click", () => {
  renderPlayers();
})
  });
};
const init = async () => {
  await getPuppies();
  renderPlayers();
};
init();