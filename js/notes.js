window.onload = function () {

    let savedNote = localStorage.getItem("studyNotes");

    if (savedNote) {
        document.getElementById("note").value = savedNote;
    }

    document.getElementById("note").addEventListener("input", function () {

        localStorage.setItem(
            "studyNotes",
            this.value
        );
    });
};

function saveNote() {

    alert("Auto Save Enabled!");
}