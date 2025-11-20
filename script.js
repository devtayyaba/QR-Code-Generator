let inputText = document.querySelector("#textBox");
let downloadBtn = document.querySelector("#downBtn");
let generateBtn = document.querySelector("#genBtn");
let sizes = document.querySelector("#sizes");
let qrBody = document.querySelector(".qr-body");

let size = sizes.value;

function generateQRCode() {
  qrBody.innerText = "";
  new QRCode(qrBody, {
    text: inputText.value,
    height: size / 2,
    width: size / 2,
    colorLight: "#fff",
    colorDark: "#000",
  });
}

function isEmpty() {
  if (inputText.value.length > 0) {
    generateQRCode();
  } else {
    alert("Please Enter the text or URL to generate QR");
  }
}

generateBtn.addEventListener("click", (e) => {
  e.preventDefault();
  isEmpty();
});

sizes.addEventListener("change", (e) => {
  size = e.target.value;
  isEmpty();
});

downloadBtn.addEventListener("click", () => {
  let img = document.querySelector(".qr-body img");

  if (img != null) {
    let imgAttr = img.getAttribute("src");
    downloadBtn.setAttribute("href", imgAttr);
  } else {
    downloadBtn.setAttribute(
      "href",
      `${document.querySelector("canvas").toDataURL()}`
    );
  }
});
