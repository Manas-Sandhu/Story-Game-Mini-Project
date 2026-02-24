let step = "s1";
let box = document.getElementById("box");

function show(text) {
  if (text == "yes")
    box.innerHTML += `<p style="color:green">${text}</p>`;
  else if (text === "no")
    box.innerHTML += `<p style="color:red">${text}</p>`;
  else box.innerHTML += `<h3>${text}</h3>`;
}

function askquestion(text) {
  show(text);
  setTimeout(() => {
    let res = prompt("Enter Yes/no").trim().toLowerCase();
    while (res != "yes" && res != "no") {
      res = prompt("Enter Yes/no").trim().toLowerCase();
    }
    show(res);
    some(res);
  }, 3000);
}

function current(text) {
  box.innerHTML += `<h4 style="color:blue">${text}</h4>`;
}

function some(ans) {
  if (step == "s1") {
    if (ans == "yes") {
      step = "s11";
      current("You slowly walk toward the bathroom. The door creaks as you push it open.");
      askquestion("Do you pull back the shower curtain?");
    } else {
      step = "s12";
      current("You decide not to risk it. The silence around you grows heavier.");
      askquestion("Do you check the drawing room instead?");
    }

  } else if (step == "s11") {

    if (ans == "yes") {
      current("You pull back the curtain… and there it is. Mystery solved.");
    } else {
      step = "s1";
      current("You hesitate. The tension only builds.");
      askquestion("Do you gather your courage and check the bathroom again?");
    }

  } else if (step == "s12") {

    if (ans === "yes") {
      step = "s1";
      current("Nothing seems out of place here… but the uneasy feeling remains.");
      askquestion("Do you return and investigate the bathroom?");
    } else {
      step = "s1";
      current("The house feels strangely quiet. Avoiding it won’t make the mystery disappear.");
      askquestion("Do you go back and check the bathroom?");
    }

  }
}

askquestion("You hear a strange noise echo through the house. Do you want to check the bathroom?");