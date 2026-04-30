"use strict";

function formattedString(value) {
  const items = value.split(",");

  return `
    <ul class="list-unstyled mb-0">
      ${items.map(item => `<li>${item.trim()}</li>`).join("")}
    </ul>
  `;
}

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
                  <div class="card h-100 w-100"  onclick="getOneRecord('${data.records[i].id}')">
                    <a href="javascript:void(0)">
                      ${
                        images
                          ? `<img class="card-img-top card-img-fixed" alt="${name}" src="${images[0].url}">`
                          : ``
                      }
                    </a>
                    <div class="card-body text-center">
                      <h6 class="card-title mb-0" style="font-family: 'Limelight', serif; color: #007bff">${name}</h6>
                    </div>
                  </div>
                </div>
                `;
            }
            getResultElement.innerHTML = newHtml;
        });
    }

async function getOneRecord(id) {
  const modalElement = document.getElementById('recordModal');
  const modalBody = document.getElementById("modal-content-area");
  
  const bsModal = new bootstrap.Modal(modalElement);
  
  modalBody.innerHTML = `
    <div class="d-flex justify-content-center">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>`;
  
  bsModal.show();

  try {
    const response = await fetch(`https://api.airtable.com/v0/appf1VUeEUN6VV4Hu/Table%201/${id}`, {
      method: "GET",
      headers: { Authorization: `Bearer patu1wSfopRQ4f4b9.fdf6d617edecafd99a4aa66d1bb3e495f4fdf1287fc65e8b2a0ea26a64bc51c6` }
    });
    
    const data = await response.json();
    const f = data.fields;

    const address = f["Location"];

    let directionsButton = "";

    if (address && address !== "N/A") {
      const encodedAddress = encodeURIComponent(address);

      directionsButton = `
        <a href="https://www.google.com/maps?q=${encodedAddress}"
          target="_blank"
          class="btn btn-sm btn-primary mt-2">
          Get Directions
        </a>
      `;
    } else {
      directionsButton = `<span class="text-muted">No location available</span>`;
    }

    let hours = f["Hours"];

      let formattedHours =
        hours && hours !== "N/A"
          ? formattedString(hours)
          : `<span class="text-muted">N/A</span>`;


    const newHtml = `
      <div class="container-fluid">

        <div class="row g-4 align-items-start">
          <div class="col-md-6">

            ${f["Image"] ? `
              <img class="img-fluid rounded shadow-sm mb-3" src="${f["Image"][0].url}">
            ` : ''}

            <h2 class="fw-bold mb-2" style="font-family: 'Limelight', serif;">
              ${f["Name"]}
            </h2>

          </div>

          <div class="col-md-6 border-start">

            <h6 style="font-family: 'Limelight', serif;">Hours</h6>
            <div class="text-muted">
              ${formattedHours}
            </div>

          </div>

        </div>

        <div class="border-bottom my-3"></div>

        <div class="row g-4">

          <div class="col-md-6">

            <p class="mb-1">
              <strong style="font-family: 'Limelight', serif;">Phone:</strong>
              ${f["Phone Number"]}
            </p>

            <p class="mb-1">
              <strong style="font-family: 'Limelight', serif;">Availability:</strong>
              ${f["Availability (walk in/appointment)"]}
            </p>

            <p class="mb-1">
              <strong style="font-family: 'Limelight', serif;">Make an Appointment:</strong>
              ${f["appointment setup"] && f["appointment setup"] !== "N/A"
                ? `<a href="${f["appointment setup"]}" target="_blank" class="btn btn-sm btn-primary">
                    Book Appointment
                  </a>`
                : `<span class="text-muted">No Online Appointment Scheduling</span>`
              }
            </p>

          </div>

          <div class="col-md-6">

            <div class="mb-2">
              <p class="mb-1">
                <strong style="font-family: 'Limelight', serif;">Location:</strong>
                ${f["Location"]}
              </p>
              ${directionsButton}
            </div>

            <h6 style="font-family: 'Limelight', serif;">Website</h6>

            ${f["Website"] && f["Website"] !== "N/A"
              ? `<a href="${f["Website"]}" target="_blank" class="btn btn-sm btn-primary">
                  Visit Website
                </a>`
              : `<span class="text-muted">No Website Available</span>`
            }

          </div>

          <div class="col-12 bg-light p-3 rounded">

            <h6 class="fw-bold" style="font-family: 'Limelight', serif;">
              Star Rating
            </h6>

            <p class="mb-0">${f["Stars"]}</p>

          </div>

        </div>
      </div>
      `;
    modalBody.innerHTML = newHtml;

  } catch (error) {
    console.error("Error:", error);
    modalBody.innerHTML = `<div class="alert alert-danger">Failed to load details. Please try again.</div>`;
  }
}

async function getDropdownItem() {
    let getResultElement = document.getElementById("dropdownItem");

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
              let name = data.records[i].fields["Name"];
              let id = data.records[i].id;

              newHtml += `
              <a class="dropdown-item" href="#" onclick="getOneRecord('${id}')">
                ${name}
              </a>
                `;
            }
            getResultElement.innerHTML = newHtml;
        });
    }

let idParams = window.location.search.split("?id=");
getDropdownItem();
if (idParams.length >= 2) {
  getOneRecord(idParams[1]);
} else {
  getAllRecords();
}
