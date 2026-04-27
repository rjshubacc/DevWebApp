// /* before code and / after code will block comment

"use strict";

async function getAllRecords() {
    let getResultElement = document.getElementById("content");

    await fetch(
        'https://api.airtable.com/v0/appf1VUeEUN6VV4Hu/Table%201',
        {
        method: "GET",
        headers: {
            Authorization: `Bearer patu1wSfopRQ4f4b9.fdf6d617edecafd99a4aa66d1bb3e495f4fdf1287fc65e8b2a0ea26a64bc51c6`,
        }
    },)

        .then((response) => response.json())
        .then((data) => {
            console.log(data);

            getResultElement.innerHTML = "";

            let newHtml = "";

            for (let i = 0; i < data.records.length; i++) {
                let images = data.records[i].fields["Image"];
                let name = data.records[i].fields["Name"];

                newHtml += `
                
                <div class="card" style="width: 18rem;">
                <a href="index.html?id=${data.records[i].id}">${
                images
                    ? `<img class="card-img-top rounded" alt="${name}" src="${images[0].url}">`
                    : ``
                }
                </a>
                <div class="card-body">
                    <h5 class="card-title">${name}</h5>
                </div>
                </div>
                `;
            }
            getResultElement.innerHTML = newHtml;
        });
    }

async function getOneRecord(id) {
  let jobsResultElement = document.getElementById("content");

  const options = {
    method: "GET",
    headers: {
      Authorization: `Bearer patu1wSfopRQ4f4b9.fdf6d617edecafd99a4aa66d1bb3e495f4fdf1287fc65e8b2a0ea26a64bc51c6`,
    },
  };

  await fetch(
    'https://api.airtable.com/v0/appf1VUeEUN6VV4Hu/Table%201',
    options
  )
    .then((response) => response.json())
    .then((data) => {
      console.log(data); // response is a single object

      let images = data.fields["Image"];
      let name = data.fields["Name"];
      let price = data.fields["Phone number"];
      let availability = data.fields["Availability (walk in/appointment)"];
      let medium = data.fields["Website"];
      let size = data.fields["appointment setup"];
      let description = data.fields["Stars"];
    
      let newHtml = `
        <div class="card list mb-3">
  <div class="row g-0">
    <div class="col-md-4 d-flex justify-content-center align-items-center">
     ${
       images
         ? `<img class="img-fluid back ms-4" alt="${name}" src="${images[0].url}">`
         : ''
     }
    </div>
    <div class="col-md-6 d-flex justify-content-center align-items-center desc">
      <div class="card-body">
        <h5 class="card-title bar">${name}</h5>
        <p class="card-text">${price}</p>
        <p class="card-text">${availability}></p>
      </div>
    </div>
  </div>
</div>

<div class="card list mb-3">
  <div class="row g-0">
       <div class="col-md-6 d-flex justify-content-center align-items-center">
       <div class="card-body">
       <div class="card-group hours mx-auto">
  <div class="card list hours shift">
    <div class="card-body">
      <h4 class="card-title">🕔 Hours</h4>
      <p class="card-text">${size}</p>

    </div>
  </div>
  <div class="card list hours">
    <div class="card-body">
      <h4 class="card-title">😁 🕔 Happy Hours</h4>
      <p class="card-text">${medium}</p>
</div>
  </div>
</div>
<div class="moves">
<table class="table misc">
    <tbody>
    <tr>
      <th scope="row misc">Neighborhood</th>
      <td class="card-text">${description}</td>
    </tr>
  </tbody>
</table>
</div>
</div>
</div>
</div>
</div>
      `;

      jobsResultElement.innerHTML = newHtml;
    });
}

let idParams = window.location.search.split("?id=");
if (idParams.length >= 2) {
  getOneRecord(idParams[1]); // create detail view HTML w/ our id
} else {
  getAllRecords(); // no id given, fetch summaries
}
