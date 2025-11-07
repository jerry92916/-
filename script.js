function showSpotInfo() {
  const infoBox = document.getElementById("spot-info");
  const mapFrame = document.getElementById("mapFrame");
  const spot = document.getElementById("spot").value;

  const info = {
    "建功嶼": {
      text: "位於金城鎮南端，退潮時可步行登島，是觀察潮間帶生物與歷史遺跡的熱門地點。",
      map: "https://www.google.com/maps?q=建功嶼+金門&output=embed"
    },
    "后湖": {
      text: "以廣闊的沙灘和豐富的螺貝聞名，適合生態觀察與賞鳥活動。",
      map: "https://www.google.com/maps?q=后湖+金門&output=embed"
    },
    "珠山": {
      text: "地勢平緩，生態多樣，是學校戶外教學與研究的常見場域。",
      map: "https://www.google.com/maps?q=珠山+金門&output=embed"
    },
    "翟山": {
      text: "擁有岩礁地形，適合觀察附著性生物如藤壺、海藻與石鱉。",
      map: "https://www.google.com/maps?q=翟山+金門&output=embed"
    }
  };

  if (spot && info[spot]) {
    infoBox.style.display = "block";
    infoBox.innerHTML = `<h3>${spot}</h3><p>${info[spot].text}</p>`;
    mapFrame.src = info[spot].map;
  } else {
    infoBox.style.display = "none";
    mapFrame.src = "https://www.google.com/maps?q=金門&output=embed";
  }
}
