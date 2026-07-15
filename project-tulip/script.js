console.log("Hello Raiyan 🚀");
const btn = document.getElementById("btn");

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");

btn.addEventListener("click", function () {

    page1.style.display = "none";
    page2.style.display = "block";

});
const text = "Assalamu Alaikum Anuu...";
let index = 0;

function typeWriter() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
    }
}

typeWriter();