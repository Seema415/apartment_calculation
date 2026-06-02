let tenants = JSON.parse(localStorage.getItem("tenants")) || [];

/* Save Tenant */
function saveTenant() {

    const roomNo = document.getElementById("roomNo").value;
    const tenantName = document.getElementById("tenantName").value;

    const rent = Number(document.getElementById("rent").value);
    const deposit = Number(document.getElementById("deposit").value);

    const maintenance = Number(document.getElementById("maintenance").value);

    const previousReading = Number(document.getElementById("previousReading").value);

    const currentReading = Number(document.getElementById("currentReading").value);

    const electricityRate = Number(document.getElementById("electricityRate").value);

    const extraCharges = Number(document.getElementById("extraCharges").value);

    const discount = Number(document.getElementById("discount").value);

    const paymentStatus = document.getElementById("paymentStatus").value;

    /* Electricity */
    const units = currentReading - previousReading;

    const electricityBill = units * electricityRate;

    /* Total */
    const total =
        rent +
        maintenance +
        electricityBill +
        extraCharges -
        discount;

    const tenant = {
        roomNo,
        tenantName,
        rent,
        deposit,
        maintenance,
        previousReading,
        currentReading,
        electricityRate,
        electricityBill,
        extraCharges,
        discount,
        total,
        paymentStatus
    };

    /* Update Existing */
    const existingIndex =
        tenants.findIndex(
            t => t.roomNo === roomNo
        );

    if (existingIndex !== -1) {
        tenants[existingIndex] = tenant;
    } else {
        tenants.push(tenant);
    }

    localStorage.setItem(
        "tenants",
        JSON.stringify(tenants)
    );

    displayTenants();

    clearForm();

    alert("Tenant Saved Successfully!");
}

/* Display */
function displayTenants(filteredTenants = tenants) {

    const tenantTable =
        document.getElementById("tenantTable");

    tenantTable.innerHTML = "";

    let totalCollection = 0;
    let pendingAmount = 0;
    let electricityTotal = 0;

    filteredTenants.forEach((tenant, index) => {

        totalCollection += tenant.total;

        electricityTotal += tenant.electricityBill;

        if (tenant.paymentStatus === "Pending") {
            pendingAmount += tenant.total;
        }

        let statusClass = "";

        if (tenant.paymentStatus === "Paid") {
            statusClass = "status-paid";
        }
        else if (tenant.paymentStatus === "Pending") {
            statusClass = "status-pending";
        }
        else {
            statusClass = "status-partial";
        }

        tenantTable.innerHTML += `
            <tr>
                <td>${tenant.roomNo}</td>
                <td>${tenant.tenantName}</td>
                <td>₹${tenant.rent}</td>
                <td>₹${tenant.electricityBill}</td>
                <td>₹${tenant.maintenance}</td>
                <td>₹${tenant.extraCharges}</td>
                <td>₹${tenant.discount}</td>
                <td><b>₹${tenant.total}</b></td>

                <td>
                    <span class="${statusClass}">
                        ${tenant.paymentStatus}
                    </span>
                </td>

                <td>

                    <button
                        class="btn btn-sm btn-warning"
                        onclick="editTenant(${index})">
                        Edit
                    </button>

                    <button
                        class="btn btn-sm btn-danger"
                        onclick="deleteTenant(${index})">
                        Delete
                    </button>

                </td>

            </tr>
        `;
    });

    /* Dashboard */
    document.getElementById("totalRooms")
        .innerText = filteredTenants.length;

    document.getElementById("totalCollection")
        .innerText = `₹${totalCollection}`;

    document.getElementById("pendingAmount")
        .innerText = `₹${pendingAmount}`;

    document.getElementById("electricityTotal")
        .innerText = `₹${electricityTotal}`;
}

/* Edit */
function editTenant(index) {

    const tenant = tenants[index];

    document.getElementById("roomNo").value =
        tenant.roomNo;

    document.getElementById("tenantName").value =
        tenant.tenantName;

    document.getElementById("rent").value =
        tenant.rent;

    document.getElementById("deposit").value =
        tenant.deposit;

    document.getElementById("maintenance").value =
        tenant.maintenance;

    document.getElementById("previousReading").value =
        tenant.previousReading;

    document.getElementById("currentReading").value =
        tenant.currentReading;

    document.getElementById("electricityRate").value =
        tenant.electricityRate;

    document.getElementById("extraCharges").value =
        tenant.extraCharges;

    document.getElementById("discount").value =
        tenant.discount;

    document.getElementById("paymentStatus").value =
        tenant.paymentStatus;
}

/* Delete */
function deleteTenant(index) {

    if (confirm("Delete this tenant?")) {

        tenants.splice(index, 1);

        localStorage.setItem(
            "tenants",
            JSON.stringify(tenants)
        );

        displayTenants();
    }
}

/* Search */
function searchTenant() {

    const search =
        document.getElementById("searchRoom")
        .value
        .toLowerCase();

    const filteredTenants =
        tenants.filter(tenant =>
            tenant.roomNo
            .toLowerCase()
            .includes(search)
        );

    displayTenants(filteredTenants);
}

/* Excel Export */
function exportToExcel() {

    const worksheet =
        XLSX.utils.json_to_sheet(tenants);

    const workbook =
        XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Tenants"
    );

    XLSX.writeFile(
        workbook,
        "Apartment_Report.xlsx"
    );
}

/* Clear */
function clearForm() {

    document.getElementById("tenantName").value = "";

    document.getElementById("rent").value = "";

    document.getElementById("deposit").value = "";

    document.getElementById("maintenance").value = 0;

    document.getElementById("previousReading").value = "";

    document.getElementById("currentReading").value = "";

    document.getElementById("electricityRate").value = 12;

    document.getElementById("extraCharges").value = 0;

    document.getElementById("discount").value = 0;
}

/* Load */
displayTenants();