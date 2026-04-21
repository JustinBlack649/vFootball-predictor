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
    
    let scoreA = Math.round(expectedA);
    let scoreB = Math.round(expectedB);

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
}