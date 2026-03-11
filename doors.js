const BASE_ID = "appE8V4YRjD1oMyAh";
const TOKEN = "patzedNk5Ajw0hDVV.3a40cf6d6873b331965f7f04c1288b9b92be43068532b9d9e674658316aa75f7";

const urlParams = new URLSearchParams(window.location.search);
const programId = urlParams.get("program");

const doorList = document.getElementById("door-list");

const doorUrl = `https://api.airtable.com/v0/${BASE_ID}/Doors`;

fetch(doorUrl, {
  headers: {
    Authorization: `Bearer ${TOKEN}`
  }
})
.then(res => res.json())
.then(data => {

  data.records.forEach(record => {

    const doorName = record.fields["Door Name"];
    const program = record.fields["Program"];

    if(program && program.includes(programId)){

      const button = document.createElement("button");

      button.innerText = doorName;

      button.style.display = "block";
      button.style.margin = "10px";
      button.style.padding = "10px";

      button.onclick = () => {

  window.location.href =
  "quiz.html?door=" + record.id;

};

      doorList.appendChild(button);

    }

  });

});