const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);

const pRed = document.createElement("p");
pRed.textContent = "Hey I’m red!";
pRed.classList.add("red-text");

const hBlue = document.createElement("h3");
hBlue.textContent = "I’m a blue h3!";
hBlue.classList.add("blue-text");

const newDiv = document.createElement("div");
newDiv.classList.add("div-style");

const hDiv = document.createElement("h1"); // filho de newDiv
hDiv.textContent = "I’m in a div";

const pDiv = document.createElement("p"); // filho de newDiv
pDiv.textContent = "ME TOO!";

newDiv.appendChild(hDiv);
newDiv.appendChild(pDiv);

container.appendChild(pRed);
container.appendChild(hBlue);
container.appendChild(newDiv);