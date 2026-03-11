let currentUser = "";

function saveUser(){

  const input = document.getElementById("username");
  currentUser = input.value;

  alert("Welcome " + currentUser);

}
const BASE_ID = "appE8V4YRjD1oMyAh";
const TOKEN = "patzedNk5Ajw0hDVV.3a40cf6d6873b331965f7f04c1288b9b92be43068532b9d9e674658316aa75f7";

const urlParams = new URLSearchParams(window.location.search);
const doorId = urlParams.get("door");

const quizList = document.getElementById("quiz-list");

const quizUrl = `https://api.airtable.com/v0/${BASE_ID}/Quiz`;

let progressData = [];

fetch("https://api.airtable.com/v0/appE8V4YRjD1oMyAh/Progress",{

  headers:{
    Authorization:"Bearer patzedNk5Ajw0hDVV.3a40cf6d6873b331965f7f04c1288b9b92be43068532b9d9e674658316aa75f7"
  }

})
.then(res => res.json())
.then(data => {

  progressData = data.records;

});

fetch(quizUrl, {
  headers: {
    Authorization: `Bearer ${TOKEN}`
  }
})
.then(res => res.json())
.then(data => {

  let quizzes = [];

data.records.forEach(record => {

  const door = record.fields["Door"];

  if(door && door.includes(doorId)){

    quizzes.push(record);

  }

});

quizzes.sort((a,b)=>{

  return a.fields["Order"] - b.fields["Order"];

});

quizzes.forEach((record,index)=>{

  const quizName = record.fields["Quiz Name"];
  const link = record.fields["Link"];
  const mandatory = record.fields["Mandatory Pass"];
  const minScore = record.fields["Minimum Score"];

const alreadyDone = progressData.find(p =>
  p.fields.User === currentUser &&
  p.fields.Quiz === quizName
);

  const button = document.createElement("button");

  button.innerText = quizName;

  if(alreadyDone){
  button.innerText = quizName + " ✔";
}

  button.style.display="block";
  button.style.margin="10px";
  button.style.padding="10px";

  if(index === 0 || alreadyDone){

    button.onclick = ()=>{

  if(mandatory){

    const score = prompt("Enter your score");

    if(score < minScore){

      alert("Score must be at least " + minScore);
      return;

    }

  }

  window.open(link,"_blank");

// simpan progress ke Airtable
fetch("https://api.airtable.com/v0/appE8V4YRjD1oMyAh/Progress",{

  method:"POST",

  headers:{
    "Authorization":"Bearer patzedNk5Ajw0hDVV.3a40cf6d6873b331965f7f04c1288b9b92be43068532b9d9e674658316aa75f7",
    "Content-Type":"application/json"
  },

  body:JSON.stringify({
    fields:{
      "User": currentUser,
      "Quiz": quizName,
      "Score": mandatory ? score : 100
    }
  })

});

  button.disabled = true;

  const nextButton = button.nextElementSibling;

  if(nextButton){
    nextButton.disabled = false;
    nextButton.innerText = nextButton.innerText.replace(" 🔒","");
  }

};

  }else{

    button.disabled = true;

    button.innerText = quizName + " 🔒";

  }

  quizList.appendChild(button);

});

})
.catch(error => {
  console.log(error);
});