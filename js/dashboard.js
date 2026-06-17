window.onload = function () {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let completed = tasks.filter(task => task.completed).length;

    let total = tasks.length;

    let percentage = 0;

    if (total > 0) {
        percentage = Math.round((completed / total) * 100);
    }

    document.getElementById("totalTasks").innerText = total;
    document.getElementById("completedTasks").innerText = completed;
    document.getElementById("progressPercent").innerText = percentage + "%";

    let notes = localStorage.getItem("studyNotes");

    if (notes && notes.trim() !== "") {
        document.getElementById("notesStatus").innerText = "Available";
    } else {
        document.getElementById("notesStatus").innerText = "No Notes";
    }
};