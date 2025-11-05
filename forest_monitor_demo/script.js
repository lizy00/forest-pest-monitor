const mapWidth = 2173;
const mapHeight = 1337;

const pointsPixel = {
    1: { name: "日照", img: "img/rizhao.jpg", count: 45, x: 1283, y: 959 },
    2: { name: "烟台", img: "img/yantai.jpg", count: 30, x: 1859, y: 210 },
    3: { name: "威海", img: "img/weihai.jpg", count: 27, x: 1997, y: 225 }
};

let pointCounts = { 1: 0, 2: 0, 3: 0 };

function setPoints() {
    const mapImg = document.getElementById("map");
    for (let id in pointsPixel) {
        const point = document.getElementById("point" + id);
        const leftPercent = (pointsPixel[id].x / mapWidth) * 100;
        const topPercent = (pointsPixel[id].y / mapHeight) * 100;
        point.style.left = leftPercent + "%";
        point.style.top = topPercent + "%";
    }
}
window.onload = setPoints;
window.onresize = setPoints;

function showPopup(id) {
    const popup = document.getElementById("popup");
    const popupImg = document.getElementById("popup-img");
    const popupResult = document.getElementById("popup-result");
    const popupTime = document.getElementById("popup-time");
    const loader = document.getElementById("loader");

    popup.style.display = "block";
    popupImg.style.display = "none";
    loader.style.display = "block";
    popupResult.textContent = "正在采集与识别...";
    popupTime.textContent = "";

    document.getElementById("system-status").textContent = "正在采集：" + pointsPixel[id].name;

    setTimeout(() => {
        loader.style.display = "none";
        popupImg.src = pointsPixel[id].img;
        popupImg.style.display = "block";

        const now = new Date();
        const timeString = now.toLocaleString();

        popupResult.textContent = "识别数量：" + pointsPixel[id].count + "只";
        popupTime.textContent = "采集时间：" + timeString;

        document.getElementById("system-status").textContent = "采集完成：" + pointsPixel[id].name;

        pointCounts[id] = pointsPixel[id].count;
        updateStatistics();

    }, 4000);
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

function refreshStatus() {
    document.getElementById("system-status").textContent = "等待操作";
    for (let i = 1; i <= 3; i++) pointCounts[i] = 0;
    updateStatistics();
}

function updateStatistics() {
    let total = 0;
    for (let i = 1; i <= 3; i++) total += pointCounts[i];
    document.getElementById("count-point1").textContent = "日照：" + pointCounts[1] + "只";
    document.getElementById("count-point2").textContent = "烟台：" + pointCounts[2] + "只";
    document.getElementById("count-point3").textContent = "威海：" + pointCounts[3] + "只";
    document.getElementById("total-count").textContent = "总识别数量：" + total + "只";
}

/* ---- 流程图模态框 ---- */
function openFlow() {
    document.getElementById("flow-modal").style.display = "block";
}
function closeFlow() {
    document.getElementById("flow-modal").style.display = "none";
}
