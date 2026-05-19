const menuToggle = document.querySelector(".menu-toggle");
const siteMenu = document.querySelector(".site-menu");

if (menuToggle && siteMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = siteMenu.classList.toggle("open");
        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            siteMenu.classList.remove("open");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

function closeModal() {
    const modal = document.getElementById("aiModal");
    if (!modal) return;
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
}

async function analyzeSeafood(imagePath) {
    const modal = document.getElementById("aiModal");
    const result = document.getElementById("modalResult");
    const title = document.getElementById("modalTitle");

    if (!modal || !result || !title) return;

    modal.style.display = "block";
    modal.setAttribute("aria-hidden", "false");
    title.textContent = "AI 食材分析";
    result.innerHTML = "AI 正在分析食材中 ...";

    try {
        const imgResponse = await fetch(imagePath);
        const blob = await imgResponse.blob();
        const base64 = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(blob);
        });

        const response = await fetch("http://210.59.95.42:8010/analyze-bread", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                image_base64: base64
            })
        });

        const data = await response.json();
        result.innerHTML = data.analysis.replace(/\n/g, "<br>");
    } catch (error) {
        result.innerHTML = "分析失敗，請檢查 FastAPI 是否正常啟動，或確認目前網頁是透過本機伺服器開啟。";
        console.error(error);
    }
}

window.onclick = function(event) {
    const modal = document.getElementById("aiModal");
    if (modal && event.target === modal) {
        closeModal();
    }
};
