
// =====================================
// DATA ALAT PERTANIAN
// =====================================

const tools = [
    {
        id: "sekop",
        name: "Sekop",
        model: "models/sekop.glb",
        icon: "fa-shovel",
        description:
            "Sekop merupakan alat pertanian yang digunakan untuk menggali, memindahkan, dan mengangkat tanah.",
        function:
            "Membantu menggali tanah, memindahkan pasir, mengangkat pupuk, serta membuat lubang untuk tanaman.",
        steps: [
            "Pegang gagang sekop dengan kedua tangan.",
            "Arahkan bagian mata sekop ke tanah.",
            "Tekan sekop menggunakan kaki jika diperlukan.",
            "Angkat dan pindahkan tanah sesuai kebutuhan."
        ]
    },

    {
        id: "arit",
        name: "Arit",
        model: "models/arit.glb",
        icon: "fa-sickle",
        description:
            "Arit merupakan alat pertanian tradisional dengan mata pisau melengkung yang digunakan untuk memotong tanaman.",
        function:
            "Digunakan untuk memanen padi, memotong rumput, dan membersihkan tanaman liar.",
        steps: [
            "Pegang gagang arit dengan kuat.",
            "Arahkan mata pisau ke bagian tanaman.",
            "Lakukan gerakan memotong secara hati-hati.",
            "Jauhkan tangan dari bagian mata pisau."
        ]
    },

    {
        id: "garu",
        name: "Garu",
        model: "models/garu.glb",
        icon: "fa-grip-lines",
        description:
            "Garu adalah alat pertanian yang memiliki beberapa gigi atau mata penggaruk untuk mengolah permukaan tanah.",
        function:
            "Digunakan untuk meratakan tanah, menggemburkan permukaan tanah, dan mengumpulkan sisa tanaman.",
        steps: [
            "Pegang gagang garu dengan kedua tangan.",
            "Letakkan bagian gigi garu di permukaan tanah.",
            "Tarik atau dorong garu secara teratur.",
            "Ulangi hingga permukaan tanah rata."
        ]
    },

    {
        id: "pump-sprayer",
        name: "Pump Sprayer",
        model: "models/sprayer.glb",
        icon: "fa-spray-can",
        description:
            "Pump sprayer merupakan alat penyemprot cairan yang digunakan dalam kegiatan pemeliharaan tanaman.",
        function:
            "Menyemprotkan air, pupuk cair, atau pestisida sesuai petunjuk penggunaan produk.",
        steps: [
            "Pastikan tangki dan selang dalam kondisi baik.",
            "Isi cairan sesuai petunjuk produk.",
            "Gunakan alat pelindung diri yang sesuai.",
            "Pompa dan arahkan nozzle ke tanaman.",
            "Bersihkan alat setelah selesai digunakan."
        ]
    },

    {
        id: "cangkul",
        name: "Cangkul",
        model: "models/cangkul.glb",
        icon: "fa-trowel",
        description:
            "Cangkul merupakan alat pertanian dengan mata logam yang dipasang pada gagang untuk mengolah tanah.",
        function:
            "Digunakan untuk menggemburkan tanah, membuat bedengan, membersihkan gulma, dan membuat saluran.",
        steps: [
            "Pegang gagang cangkul dengan kedua tangan.",
            "Posisikan mata cangkul menghadap tanah.",
            "Angkat cangkul secukupnya.",
            "Arahkan mata cangkul ke tanah secara terkontrol.",
            "Ulangi hingga tanah menjadi gembur."
        ]
    }
];


// =====================================
// ELEMENT WEBSITE
// =====================================

const toolGrid = document.getElementById("toolGrid");

const modelViewer = document.getElementById("modelViewer");
const modelStatus = document.getElementById("modelStatus");

const toolName = document.getElementById("toolName");
const toolDescription = document.getElementById("toolDescription");
const toolFunction = document.getElementById("toolFunction");
const toolSteps = document.getElementById("toolSteps");

const scaleSlider = document.getElementById("scaleSlider");
const scaleValue = document.getElementById("scaleValue");

const resetView = document.getElementById("resetView");
const rotateToggle = document.getElementById("rotateToggle");

let currentTool = null;
let isRotating = true;


// =====================================
// MEMBUAT KARTU ALAT
// =====================================


function renderTools() {

    toolGrid.innerHTML = "";

    tools.forEach((tool, index) => {

        const card = document.createElement("div");

        card.className = "tool-card";

        card.innerHTML = `
            <div class="card-icon">

                <model-viewer
                    class="card-model"
                    src="${tool.model}"
                    alt="Model 3D ${tool.name}"
                    camera-controls
                    auto-rotate
                    rotation-per-second="20deg"
                    shadow-intensity="1"
                    environment-image="neutral">

                    <div slot="poster" class="card-placeholder">
                        <i class="fa-solid ${tool.icon}"></i>
                        <span>Model 3D ${tool.name}</span>
                    </div>

                </model-viewer>

            </div>

            <div class="card-content">

                <span class="card-number">
                    ALAT PERTANIAN 0${index + 1}
                </span>

                <h3>${tool.name}</h3>

                <p>${tool.description}</p>

                <div class="card-footer">

                    <span class="card-number">
                        3D EXPERIENCE
                    </span>

                    <button class="view-btn"
                        data-tool="${tool.id}">

                        <i class="fa-solid fa-cube"></i>
                        Lihat dalam AR

                    </button>

                </div>

            </div>
        `;

        toolGrid.appendChild(card);

    });

}



// =====================================
// MEMILIH ALAT
// =====================================

function selectTool(id, shouldScroll = true) {

    const tool = tools.find(item => item.id === id);

    if (!tool) return;

    currentTool = tool;

    // Informasi alat

    toolName.textContent = tool.name;

    toolDescription.textContent = tool.description;

    toolFunction.textContent = tool.function;

    toolSteps.innerHTML = "";

    tool.steps.forEach(step => {

        const li = document.createElement("li");

        li.textContent = step;

        toolSteps.appendChild(li);

    });


    // Reset viewer

    modelStatus.textContent = "Memuat model 3D...";
    modelStatus.className = "status";

    modelViewer.setAttribute("src", tool.model);
    modelViewer.setAttribute("alt", "Model 3D " + tool.name);

    modelViewer.setAttribute("scale", "1 1 1");

    scaleSlider.value = 1;
    scaleValue.textContent = "1.0x";

    isRotating = true;

    modelViewer.setAttribute("auto-rotate", "");

    rotateToggle.innerHTML =
        '<i class="fa-solid fa-pause"></i> Hentikan Putaran';

    // Pindah ke bagian viewer

    if (shouldScroll) {
        document.getElementById("viewerSection")
            .scrollIntoView({ behavior: "smooth" });
    }

}


// =====================================
// EVENT TOMBOL KATALOG
// =====================================

toolGrid.addEventListener("click", function(event) {

    const button = event.target.closest("[data-tool]");

    if (!button) return;

    const id = button.dataset.tool;

    selectTool(id);

});


// =====================================
// STATUS MODEL 3D
// =====================================

// Berhasil dimuat

modelViewer.addEventListener("load", function() {

    modelStatus.textContent = "Model 3D berhasil dimuat";

    modelStatus.className = "status loaded";

});


// Gagal dimuat

modelViewer.addEventListener("error", function() {

    modelStatus.textContent =
        "Model belum tersedia atau gagal dimuat";

    modelStatus.className = "status error";

});


// =====================================
// MENGATUR UKURAN OBJEK
// =====================================

scaleSlider.addEventListener("input", function() {

    const scale = Number(this.value);

    modelViewer.setAttribute(
        "scale",
        `${scale} ${scale} ${scale}`
    );

    scaleValue.textContent = scale.toFixed(1) + "x";

});


// =====================================
// RESET VIEWER
// =====================================

resetView.addEventListener("click", function() {

    modelViewer.setAttribute(
        "camera-orbit",
        "0deg 75deg 105%"
    );

    modelViewer.setAttribute(
        "camera-target",
        "auto auto auto"
    );

    modelViewer.setAttribute(
        "scale",
        "1 1 1"
    );

    scaleSlider.value = 1;

    scaleValue.textContent = "1.0x";

    modelViewer.setAttribute("auto-rotate", "");

    isRotating = true;

    rotateToggle.innerHTML =
        '<i class="fa-solid fa-pause"></i> Hentikan Putaran';

});


// =====================================
// MENGATUR PUTARAN OTOMATIS
// =====================================

rotateToggle.addEventListener("click", function() {

    isRotating = !isRotating;

    if (isRotating) {

        modelViewer.setAttribute("auto-rotate", "");

        rotateToggle.innerHTML =
            '<i class="fa-solid fa-pause"></i> Hentikan Putaran';

    } else {

        modelViewer.removeAttribute("auto-rotate");

        rotateToggle.innerHTML =
            '<i class="fa-solid fa-play"></i> Putar Otomatis';

    }

});


// =====================================
// MENU RESPONSIVE
// =====================================

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function() {

    navMenu.classList.toggle("active");

});

navMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");

    });

});


// =====================================
// TOMBOL MULAI BELAJAR
// =====================================

document.querySelectorAll('a[href="#alat"]').forEach(link => {

    link.addEventListener("click", function() {

        // Navigasi menuju katalog alat

    });

});


// =====================================
// JALANKAN WEBSITE
// =====================================

renderTools();
renderQrCodes();

// Jika halaman dibuka dari QR Code, langsung tampilkan alat yang sesuai.
const requestedTool = new URLSearchParams(window.location.search).get("tool");
if (requestedTool && tools.some(tool => tool.id === requestedTool)) {
    selectTool(requestedTool, false);
    window.addEventListener("load", () => {
        document.getElementById("viewerSection").scrollIntoView({ behavior: "smooth" });
    });
} else {
    // Tampilan awal website
    selectTool("sekop", false);
}


// =====================================
// MEMBUAT QR CODE UNIK UNTUK SETIAP ALAT
// =====================================

function getToolUrl(toolId) {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "viewerSection";
    url.searchParams.set("tool", toolId);
    return url.toString();
}

function renderQrCodes() {
    const qrGrid = document.getElementById("qrGrid");
    if (!qrGrid) return;

    qrGrid.innerHTML = "";

    tools.forEach(tool => {
        const card = document.createElement("article");
        card.className = "qr-card";
        card.innerHTML = `
            <div class="qr-image" id="qr-${tool.id}"></div>
            <h3>${tool.name}</h3>
            <p>Scan untuk membuka model 3D ${tool.name}</p>
            <button type="button" class="control-btn qr-download" data-qr="${tool.id}">
                <i class="fa-solid fa-download"></i> Simpan QR
            </button>
        `;
        qrGrid.appendChild(card);

        const qrTarget = card.querySelector(`#qr-${tool.id}`);
        if (typeof QRCode !== "undefined") {
            new QRCode(qrTarget, {
                text: getToolUrl(tool.id),
                width: 180,
                height: 180,
                colorDark: "#174c32",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.H
            });
        } else {
            qrTarget.textContent = "QR Code gagal dibuat. Periksa koneksi internet.";
        }
    });
}

// Unduh QR Code sebagai gambar PNG.
document.getElementById("qrGrid").addEventListener("click", function(event) {
    const button = event.target.closest("[data-qr]");
    if (!button) return;

    const toolId = button.dataset.qr;
    const qrCard = button.closest(".qr-card");
    const canvas = qrCard.querySelector("canvas");
    const image = qrCard.querySelector("img");
    const dataUrl = canvas ? canvas.toDataURL("image/png") : (image ? image.src : null);

    if (!dataUrl) {
        alert("QR Code belum tersedia. Muat ulang halaman dan coba lagi.");
        return;
    }

    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `AgriAR-QR-${toolId}.png`;
    link.click();
});


// =====================================
// PEMINDAI QR LANGSUNG DARI WEBSITE
// =====================================

const scannerStatus = document.getElementById("scannerStatus");
const startScannerButton = document.getElementById("startScanner");
const stopScannerButton = document.getElementById("stopScanner");
let qrScanner = null;
let scannerRunning = false;

function resolveToolFromQr(decodedText) {
    // QR dari AgriAR menyimpan URL dengan parameter ?tool=ID.
    try {
        const scannedUrl = new URL(decodedText);
        const idFromUrl = scannedUrl.searchParams.get("tool");
        if (idFromUrl) return idFromUrl;
    } catch (error) {
        // QR mungkin berisi ID alat secara langsung.
    }

    // Mendukung QR yang hanya berisi ID alat, misalnya "arit".
    const plainId = decodedText.trim().toLowerCase();
    return tools.some(tool => tool.id === plainId) ? plainId : null;
}

async function stopQrScanner() {
    if (!qrScanner || !scannerRunning) return;
    try {
        await qrScanner.stop();
        await qrScanner.clear();
    } catch (error) {
        console.warn("Scanner berhenti:", error);
    }
    scannerRunning = false;
    startScannerButton.disabled = false;
    stopScannerButton.disabled = true;
}

startScannerButton.addEventListener("click", async function() {
    if (typeof Html5Qrcode === "undefined") {
        scannerStatus.textContent = "Library pemindai QR belum termuat. Periksa koneksi internet.";
        return;
    }
    if (scannerRunning) return;

    try {
        qrScanner = new Html5Qrcode("qr-reader");
        scannerStatus.textContent = "Meminta izin kamera...";
        startScannerButton.disabled = true;

        await qrScanner.start(
            { facingMode: "environment" },
            { fps: 10, qrbox: { width: 230, height: 230 }, aspectRatio: 1.0 },
            async (decodedText) => {
                const toolId = resolveToolFromQr(decodedText);
                if (!toolId) {
                    scannerStatus.textContent = "QR terbaca, tetapi bukan QR Code alat AgriAR yang dikenali.";
                    return;
                }

                const selected = tools.find(tool => tool.id === toolId);
                scannerStatus.textContent = `Berhasil mengenali ${selected.name}. Membuka model 3D...`;
                await stopQrScanner();
                selectTool(toolId, true);
            },
            () => {}
        );

        scannerRunning = true;
        stopScannerButton.disabled = false;
        scannerStatus.textContent = "Kamera aktif. Arahkan ke QR Code alat pertanian.";
    } catch (error) {
        console.error(error);
        scannerStatus.textContent = "Kamera tidak dapat dibuka. Izinkan akses kamera dan pastikan website menggunakan HTTPS atau localhost.";
        startScannerButton.disabled = false;
    }
});

stopScannerButton.addEventListener("click", stopQrScanner);
