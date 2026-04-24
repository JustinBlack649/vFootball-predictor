function average(arr) {
    return arr.reduce((sum, num) => sum + num, 0) / arr.length;
}

function parseInput(id) {
    return document.getElementById(id).value
        .split(",")
        .map(Number);
}

function calculateHomeBoost(homeGoals, awayGoals) {
    let boost = average(homeGoals) - average(awayGoals);
    return Math.max(0, Math.min(boost, 1));
}

function predictScore() {
    let teamAName = document.getElementById("teamAName").value;
    let teamBName = document.getElementById("teamBName").value;

    let teamAScored = parseInput("teamAScored");
    let teamBConceded = parseInput("teamBConceded");
    let teamBScored = parseInput("teamBScored");
    let teamAConceded = parseInput("teamAConceded");
    let teamAHomeGoals = parseInput("teamAHomeGoals");
    let teamAAwayGoals = parseInput("teamAAwayGoals");

    let homeBoost = calculateHomeBoost(teamAHomeGoals, teamAAwayGoals);

    // expectedA
    let expectedA = 
        ((average(teamAScored) + average(teamBConceded)) /2) + homeBoost;
    
    // expectedB
    let expectedB = 
        ((average(teamBScored) + average(teamAConceded)) /2);
    
    let scoreA = Math.round(expectedA + (Math.random() - 0.5));
    let scoreB = Math.round(expectedB + (Math.random() - 0.5));

    let totalGoals = scoreA + scoreB;

    let winProb = Math.min(
        95,
        Math.max(5, Math.round((expectedA / (expectedA + expectedB)) * 100))
    );

    let overUnder = totalGoals > 2 ? "Over 2.5" : "Under 2.5";
    let btts = (scoreA > 0 && scoreB > 0) ? "Yes" : "No";

    document.getElementById("homeName").innerText = teamAName;
    document.getElementById("awayName").innerText = teamBName;
    document.getElementById("scoreResult").innerText = `${scoreA} - ${scoreB}`;

    document.getElementById("boostResult").innerText = `Home Boost: ${homeBoost.toFixed(2)}`;

    document.getElementById("winProb").innerText = `${teamAName} Win Probability: ${winProb}%`;

    document.getElementById("overUnder").innerText = `Market: ${overUnder}`;

    document.getElementById("btts").innerText = `btts: ${btts}`;

    document.getElementById("scoreCard").style.display = "block";

    // Add prediction to history

    const tbody = document.getElementById("historyBody");
    const tr = tbody.insertRow();
    tr.innerHTML = `
            <td>${teamAName} vs ${teamBName}</td>
            <td>${scoreA} - ${scoreB}</td>
            <td>${winProb}%</td>
            <td>${overUnder}</td>
            <td>${btts}</td>`;

    let prediction = {
        match: `${teamAName} vs ${teamBName}`,
        score: `${scoreA} - ${scoreB}`,
        winProb: `${winProb}%`,
        market: overUnder,
        btts: btts
    }

    let history = JSON.parse(localStorage.getItem("predictionHistory")) || [];
    history.push(prediction);

    localStorage.setItem("predictionHistory", JSON.stringify(history));

    loadhistory();
}

function loadHistory() {
    let history = JSON.parse(localStorage.getItem("predictionHistory")) || [];

    let historyBody = document.getElementById("historyBody");
    historyBody.innerHTML = "";

    history.forEach(item => {
        let row = `
            <tr>
                <td>${item.match}</td>
                <td>${item.score}</td>
                <td>${item.winProb}</td>
                <td>${item.market}</td>
                <td>${item.btts}</td>
        `;

        historyBody.innerHTML += row;
    });
}

window.onload = loadHistory