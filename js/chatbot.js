let chatHistory = [];

function sendMessage() {

    let input = document.getElementById("userInput");
    let message = input.value.trim();

    if(message === "") return;

    let reply = getReply(message);
    speak(reply);
    chatHistory.push({
        user: message,
        bot: reply
    });

    let chatBox = document.getElementById("chatBox");

    chatBox.innerHTML += `
        <p><b>You:</b> ${message}</p>
        <p><b>Assistant:</b> ${reply}</p>
        <hr>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

    input.value = "";
}

function startVoice() {

    const recognition =
        new webkitSpeechRecognition();

    recognition.onresult =
    function(event) {

        let speech =
            event.results[0][0].transcript;

        document.getElementById("userInput").value =
            speech;
    };

    recognition.start();
}
function getReply(message) {

    message = message.toLowerCase();

    if(message.includes("hello") || message.includes("hi"))
        return "Hello! How can I help with your studies today?";

    if(message.includes("exam"))
        return "Focus on revision, previous year questions and time management.";

    if(message.includes("python"))
        return "Python is great for AI, Web Development, Data Science and Automation.";

    if(message.includes("machine learning"))
        return "Machine Learning teaches computers to learn patterns from data.";

    if(message.includes("ai"))
        return "Artificial Intelligence enables machines to simulate human intelligence.";

    if(message.includes("motivate"))
        return "Small progress every day leads to big results.";

    if(message.includes("project"))
        return "Work on projects that solve real problems and showcase them on GitHub.";

    return "Interesting question! I'm still learning. Try asking about studies, AI, exams or programming.";
}
function speak(text){

    let speech = new SpeechSynthesisUtterance();

    speech.text = text;

    speech.lang = "en-US";

    window.speechSynthesis.speak(speech);
}
document.getElementById("userInput")
.addEventListener("keydown", function(event){

    if(event.key === "Enter"){
        event.preventDefault();
        sendMessage();
    }

});