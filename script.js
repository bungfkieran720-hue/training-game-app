const BASE_ID = "appE8V4YRjD1oMyAh";
const TOKEN = "patzedNk5Ajw0hDVV.3a40cf6d6873b331965f7f04c1288b9b92be43068532b9d9e674658316aa75f7";

const url = `https://api.airtable.com/v0/${BASE_ID}/Programs`;

fetch(url, {
headers: {
Authorization: `Bearer ${TOKEN}`
}
})
.then(response => response.json())
.then(data => {

  console.log("DATA:", data);

  const programList = document.getElementById("program-list");

  if (data.records) {

    data.records.forEach(record => {

      const programName = record.fields["Program Name"];

      const button = document.createElement("button");

button.innerText = programName;

button.style.display = "block";
button.style.margin = "10px";
button.style.padding = "10px";
button.style.fontSize = "16px";

button.onclick = () => {

  window.location.href =
  "doors.html?program=" + record.id;

};

programList.appendChild(button);

    });

  }

})
.catch(error => {
  console.error("ERROR:", error);
});