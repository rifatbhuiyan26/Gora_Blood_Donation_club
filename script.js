const donorForm = document.getElementById("donorForm");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const bloodGroupInput = document.getElementById("bloodGroup");
const locationInput = document.getElementById("location");
const donorList = document.getElementById("donorList");
const donorCount = document.getElementById("donorCount");
const filterBloodGroup = document.getElementById("filterBloodGroup");
const editIndexInput = document.getElementById("editIndex");
const submitBtn = document.getElementById("submitBtn");

let donors = JSON.parse(localStorage.getItem("goraiDonors")) || [];

function saveDonors() {
  localStorage.setItem("goraiDonors", JSON.stringify(donors));
}

function resetForm() {
  donorForm.reset();
  editIndexInput.value = "-1";
  submitBtn.textContent = "Add Donor";
}

function renderDonors() {
  donorList.innerHTML = "";

  const selectedGroup = filterBloodGroup.value;
  let filteredDonors = [];

  if (selectedGroup === "All") {
    filteredDonors = donors.map((donor, index) => ({
      ...donor,
      originalIndex: index
    }));
  } else {
    filteredDonors = donors
      .map((donor, index) => ({
        ...donor,
        originalIndex: index
      }))
      .filter((donor) => donor.bloodGroup === selectedGroup);
  }

  donorCount.textContent = `${filteredDonors.length} Donor${filteredDonors.length !== 1 ? "s" : ""}`;

  if (filteredDonors.length === 0) {
    donorList.innerHTML = `<div class="no-data">No donors found.</div>`;
    return;
  }

  filteredDonors.forEach((donor) => {
    donorList.innerHTML += `
      <div class="donor-card">
        <h3>${donor.name}</h3>
        <p><strong>Phone:</strong> ${donor.phone}</p>
        <p><strong>Location:</strong> ${donor.location}</p>
        <span class="badge">${donor.bloodGroup}</span>

        <div class="action-buttons">
          <button class="btn edit-btn" onclick="editDonor(${donor.originalIndex})">Edit</button>
          <button class="btn delete-btn" onclick="deleteDonor(${donor.originalIndex})">Delete</button>
        </div>
      </div>
    `;
  });
}

donorForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const bloodGroup = bloodGroupInput.value;
  const location = locationInput.value.trim();
  const editIndex = parseInt(editIndexInput.value);

  if (name === "" || phone === "" || bloodGroup === "" || location === "") {
    alert("Please fill up all fields.");
    return;
  }

  const donorData = {
    name: name,
    phone: phone,
    bloodGroup: bloodGroup,
    location: location
  };

  if (editIndex === -1) {
    donors.push(donorData);
    alert("Donor added successfully.");
  } else {
    donors[editIndex] = donorData;
    alert("Donor updated successfully.");
  }

  saveDonors();
  resetForm();
  renderDonors();
});

function editDonor(index) {
  const donor = donors[index];
  if (!donor) return;

  nameInput.value = donor.name;
  phoneInput.value = donor.phone;
  bloodGroupInput.value = donor.bloodGroup;
  locationInput.value = donor.location;
  editIndexInput.value = index;
  submitBtn.textContent = "Update Donor";
}

function deleteDonor(index) {
  const confirmDelete = confirm("Are you sure you want to delete this donor?");
  if (!confirmDelete) return;

  donors.splice(index, 1);
  saveDonors();
  resetForm();
  renderDonors();
}

filterBloodGroup.addEventListener("change", renderDonors);

window.onload = function () {
  renderDonors();
};