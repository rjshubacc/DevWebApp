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
                <div class="col-md-4 d-flex justify-content-center my-4">
                  <div class="card h-100 w-100">
                    <a href="index.html?id=${data.records[i].id}">
                      ${
                        images
                          ? `<img class="card-img-top card-img-fixed" alt="${name}" src="${images[0].url}">`
                          : ``
                      }
                    </a>
                    <div class="card-body text-center">
                      <h6 class="card-title mb-0">${name}</h6>
                    </div>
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
      <div class="card mb-4 p-3">
        <div class="row g-3 align-items-center">
          
          <div class="col-md-4 text-center">
            ${
              images
                ? `<img class="img-fluid rounded" alt="${name}" src="${images[0].url}">`
                : ''
            }
          </div>

          <div class="col-md-8">
            <h3 class="mb-2">${name}</h3>
            <p class="mb-1"><strong>Phone:</strong> ${price}</p>
            <p class="mb-1"><strong>Availability:</strong> ${availability}</p>
          </div>

        </div>
      </div>

      <div class="row g-3 mb-4">
        <div class="col-md-6">
          <div class="card h-100 p-3">
            <h5>🕔 Hours</h5>
            <p>${size}</p>
          </div>
        </div>

        <div class="col-md-6">
          <div class="card h-100 p-3">
            <h5>😁 🕔 Happy Hours</h5>
            <p>${medium}</p>
          </div>
        </div>
      </div>

      <div class="card p-3">
        <h5>Neighborhood</h5>
        <p>${description}</p>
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
