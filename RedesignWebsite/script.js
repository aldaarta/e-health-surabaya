
// ======================================
// E-HEALTH SURABAYA - JAVASCRIPT
// ======================================

let selectedFacility = "RSUD dr. M. Soewandhie";
let selectedPoli = "";
let selectedDate = "Sel, 08 Desember 2026";
let selectedSession = "";
let currentBooking = null;
let queueNumber = 18;

// ======================================
// 1. PILIH FASILITAS KESEHATAN
// ======================================

document.querySelectorAll(
    '#pendaftaran .facility-card a'
).forEach(button => {
    button.addEventListener("click", function () {
        selectedFacility = this.closest(".facility-card")
            .querySelector("h3").textContent;

        alert("Fasilitas dipilih: " + selectedFacility);
    });
});

// ======================================
// 2. PILIH POLI
// ======================================

document.querySelectorAll(
    '#pilih-poli .facility-card a'
).forEach(button => {
    button.addEventListener("click", function () {
        selectedPoli = this.closest(".facility-card")
            .querySelector("h3").textContent;

        alert("Poli berhasil dipilih: " + selectedPoli);
    });
});

// ======================================
// 3. PILIH TANGGAL
// ======================================

document.querySelectorAll(".date-grid button")
    .forEach(button => {

    button.addEventListener("click", function () {

        document.querySelectorAll(".date-grid button")
            .forEach(item => item.classList.remove("selected"));

        this.classList.add("selected");

        selectedDate = this.textContent.trim();

    });

});

// ======================================
// 4. PILIH SESI PELAYANAN
// ======================================

document.querySelectorAll(
    '#jadwal .facility-card a'
).forEach(button => {

    button.addEventListener("click", function () {

        selectedSession = this.closest(".facility-card")
            .querySelector("h3").textContent;

    });

});

// ======================================
// 5. FORM DATA PASIEN
// ======================================

const registrationButton = document.querySelector(
    '#data-pasien .full'
);

if (registrationButton) {

    registrationButton.addEventListener("click", function (event) {

        event.preventDefault();

        const form = document.querySelector(".form-card");

        const inputs = form.querySelectorAll(
            'input:not([type="radio"]), select, textarea'
        );

        const nik = inputs[0].value.trim();
        const nama = inputs[1].value.trim();
        const tanggalLahir = inputs[2].value;
        const telepon = inputs[3].value.trim();
        const jenisKelamin = inputs[4].value;
        const alamat = inputs[5].value.trim();

        const penjamin = form.querySelector(
            'input[name="jaminan"]:checked'
        );

        const nomorBPJS = inputs[6].value.trim();

        if (
            !nik || !nama || !tanggalLahir ||
            !telepon || !jenisKelamin ||
            !alamat || !penjamin
        ) {
            alert("Mohon lengkapi seluruh data pasien!");
            return;
        }

        if (!/^\d{16}$/.test(nik)) {
            alert("NIK harus terdiri dari 16 digit!");
            return;
        }

        if (penjamin.value === "on" && !nomorBPJS) {
            alert("Masukkan nomor kartu BPJS!");
            return;
        }

        if (!selectedPoli || !selectedSession) {
            alert("Silakan pilih poli dan jadwal pelayanan terlebih dahulu.");
            return;
        }

        currentBooking = {
            nik: nik,
            nama: nama,
            tanggalLahir: tanggalLahir,
            telepon: telepon,
            jenisKelamin: jenisKelamin,
            alamat: alamat,
            penjamin: penjamin.parentElement.textContent.trim(),
            nomorBPJS: nomorBPJS,
            fasilitas: selectedFacility,
            poli: selectedPoli,
            tanggal: selectedDate,
            sesi: selectedSession
        };

        // Isi ringkasan pasien
        const summary = document.querySelector("#konfirmasi");

        summary.querySelector(".facility-card").innerHTML = `
            <h3>Data Pasien</h3>
            <p>Nama: ${currentBooking.nama}</p>
            <p>NIK: ${currentBooking.nik}</p>
            <p>Jenis Kelamin: ${currentBooking.jenisKelamin}</p>
            <p>Penjamin: ${currentBooking.penjamin}</p>
            <p>Nomor Telepon: ${currentBooking.telepon}</p>
        `;

        const ticket = summary.querySelector(".ticket");

        ticket.innerHTML = `
            <small>NOMOR ANTREAN ANDA</small>
            <h1>Menunggu Konfirmasi</h1>
            <p>${currentBooking.fasilitas}</p>
            <p>${currentBooking.poli}</p>
            <p>${currentBooking.tanggal}</p>
            <p>${currentBooking.sesi}</p>
        `;

        window.location.href = "#konfirmasi";

    });

}

// ======================================
// 6. KONFIRMASI PENDAFTARAN
// ======================================

const confirmButton = document.querySelector(
    '#konfirmasi > .btn-primary'
);

if (confirmButton) {

    confirmButton.addEventListener("click", function (event) {

        event.preventDefault();

        if (!currentBooking) {
            alert("Silakan isi data pendaftaran terlebih dahulu!");
            window.location.href = "#pendaftaran";
            return;
        }

        const number = String(queueNumber).padStart(3, "0");

        currentBooking.kodeAntrean = "A-" + number;
        currentBooking.kodeBooking =
            "SBY-" + Date.now().toString().slice(-10);

        currentBooking.status = "Terdaftar";

        queueNumber++;

        // Tampilkan tiket berhasil
        const success = document.querySelector("#berhasil .ticket");

        success.innerHTML = `
            <small>NOMOR ANTREAN ANDA</small>
            <h1>${currentBooking.kodeAntrean}</h1>
            <p>${currentBooking.fasilitas}</p>
            <p>${currentBooking.poli}</p>
            <p>${currentBooking.tanggal}</p>
            <p>${currentBooking.sesi}</p>
            <p>Kode Booking: ${currentBooking.kodeBooking}</p>
            <span class="tag">● Terdaftar</span>
        `;

        alert("Pendaftaran antrean berhasil!");

        window.location.href = "#berhasil";

    });

}

// ======================================
// 7. CARI DATA ANTREAN
// ======================================

const queueSearch = document.querySelector(
    '#cek .search-box input'
);

const searchButton = document.querySelector(
    '#cek .search-box a'
);

if (searchButton) {

    searchButton.addEventListener("click", function (event) {

        event.preventDefault();

        const keyword = queueSearch.value.trim();

        if (!keyword) {
            alert("Masukkan NIK atau kode booking!");
            return;
        }

        if (
            !currentBooking ||
            (
                keyword !== currentBooking.nik &&
                keyword !== currentBooking.kodeBooking
            )
        ) {
            alert("Data antrean tidak ditemukan!");
            return;
        }

        if (currentBooking.status === "Dibatalkan") {
            alert("Antrean ini sudah dibatalkan.");
            return;
        }

        const result = document.querySelector("#hasil .ticket");

        result.innerHTML = `
            <small>NOMOR ANTREAN ANDA</small>
            <h1>${currentBooking.kodeAntrean}</h1>
            <p>Fasilitas: ${currentBooking.fasilitas}</p>
            <p>Poli: ${currentBooking.poli}</p>
            <p>Tanggal: ${currentBooking.tanggal}</p>
            <p>Status: <span class="tag">${currentBooking.status}</span></p>
        `;

        alert("Data antrean berhasil ditemukan!");

        window.location.href = "#hasil";

    });

}

// ======================================
// 8. DETAIL TIKET ANTREAN
// ======================================

const detailButton = document.querySelector(
    '#hasil a[href="#detail-tiket"]'
);

if (detailButton) {

    detailButton.addEventListener("click", function (event) {

        if (!currentBooking) {
            event.preventDefault();
            alert("Belum ada data antrean.");
            return;
        }

        const ticket = document.querySelector(
            "#detail-tiket .ticket"
        );

        ticket.innerHTML = `
            <small>NOMOR ANTREAN ANDA</small>
            <h1>${currentBooking.kodeAntrean}</h1>
            <p>Fasilitas: ${currentBooking.fasilitas}</p>
            <p>Poli: ${currentBooking.poli}</p>
            <p>Tanggal: ${currentBooking.tanggal}</p>
            <p>Sesi: ${currentBooking.sesi}</p>
            <p>Kode Booking: ${currentBooking.kodeBooking}</p>
        `;

        const patient = document.querySelector(
            "#detail-tiket .facility-card"
        );

        patient.innerHTML = `
            <span class="tag">● Terverifikasi</span>
            <h3>${currentBooking.nama}</h3>
            <p>NIK: ${currentBooking.nik}</p>
            <p>Penjamin: ${currentBooking.penjamin}</p>
            <p>No. Telepon: ${currentBooking.telepon}</p>
            <p>Alamat: ${currentBooking.alamat}</p>
        `;

    });

}

// ======================================
// 9. PEMBATALAN ANTREAN
// ======================================

const cancelButton = document.querySelector(
    '#batal .btn-danger'
);

if (cancelButton) {

    cancelButton.addEventListener("click", function (event) {

        event.preventDefault();

        if (!currentBooking) {
            alert("Tidak ada antrean yang dapat dibatalkan.");
            return;
        }

        const confirmation = confirm(
            "Apakah Anda yakin ingin membatalkan antrean?"
        );

        if (confirmation) {

            currentBooking.status = "Dibatalkan";

            alert("Antrean berhasil dibatalkan.");

            window.location.href = "#cek";

        }

    });

}

// ======================================
// 10. NOTIFIKASI HALAMAN
// ======================================

console.log("e-Health Surabaya berhasil dijalankan!");
console.log("JavaScript berhasil terhubung.");
