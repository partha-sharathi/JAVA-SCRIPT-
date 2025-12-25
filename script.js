let currentVoter = null;

// Initialize votes if not present
if (!localStorage.getItem("votes")) {
    localStorage.setItem("votes", JSON.stringify({
        A: 0,
        B: 0,
        C: 0
    }));
}

function login() {
    let voterId = document.getElementById("voterId").value;

    if (voterId === "") {
        alert("Please enter Voter ID");
        return;
    }

    let votedUsers = JSON.parse(localStorage.getItem("votedUsers")) || [];

    if (votedUsers.includes(voterId)) {
        document.getElementById("message").innerText = "❌ You have already voted!";
        return;
    }

    currentVoter = voterId;
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("voteBox").classList.remove("hidden");
}

function vote(candidate) {
    let votes = JSON.parse(localStorage.getItem("votes"));

    if (candidate === "Candidate A") votes.A++;
    if (candidate === "Candidate B") votes.B++;
    if (candidate === "Candidate C") votes.C++;

    localStorage.setItem("votes", JSON.stringify(votes));

    let votedUsers = JSON.parse(localStorage.getItem("votedUsers")) || [];
    votedUsers.push(currentVoter);
    localStorage.setItem("votedUsers", JSON.stringify(votedUsers));

    document.getElementById("message").innerText = "✅ Vote submitted successfully!";
    document.getElementById("voteBox").classList.add("hidden");

    displayResults();
}

function displayResults() {
    let votes = JSON.parse(localStorage.getItem("votes"));
    document.getElementById("A").innerText = votes.A;
    document.getElementById("B").innerText = votes.B;
    document.getElementById("C").innerText = votes.C;
}

displayResults();
