let name = "";

function showEnvelope() {
    name = document.getElementById("cadetName").value;

    if (name.trim() === "") {
        alert("कृपया अपना नाम दर्ज करें।");
        return;
    }

    document.getElementById("nameBox").style.display = "none";
    document.getElementById("envelope").style.display = "block";
}

document.getElementById("envelope").onclick = function () {

    this.classList.add("open");

    document.getElementById("notice").style.display = "block";

    document.getElementById("message").innerHTML =
        "प्रिय " + name + ",<br><br>" +
        "----- अति आवश्यक सूचना -----<br><br>" +
        "आपको सूचित किया जाता है कि अब विद्यालय आना अनिवार्य है। कृपया नियमित रूप से विद्यालय आएँ तथा आगामी एनसीसी गतिविधियों, ड्रिल एवं आवश्यक निर्देशों के लिए तैयार रहें।<br><br>" +
        "----- वरिष्ठ कैडेट: प्रशांत, अर्पित एवं राजवीर -----<br><br>" +
        "🇮🇳 जय हिन्द 🇮🇳";
};

function acknowledge() {
    document.getElementById("finalMessage").style.display = "block";
    document.getElementById("finalMessage").innerHTML =
        "🫡 धन्यवाद, कैडेट!<br>🇮🇳 जय हिन्द, कैडेट!<br>MISSION ACKNOWLEDGED";
}