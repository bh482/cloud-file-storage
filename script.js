function uploadFile() {
    const fileInput = document.getElementById("fileInput");
    const file = fileInput.files[0];

    if(!file) return alert("Please select a file!");

    alert(file.name + " uploaded successfully (demo).");
    addFileToList(file.name);
}

function addFileToList(fileName) {
    const fileList = document.getElementById("fileList");
    const li = document.createElement("li");
    li.innerHTML = `<a href="#">${fileName}</a>`;
    fileList.appendChild(li);
}

// Preload demo files
window.onload = function() {
    const demoFiles = ["example1.pdf", "example2.docx"];
    demoFiles.forEach(addFileToList);
}