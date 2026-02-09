function gonoVote(array) {

    let voteCount = {}
    if (Array.isArray(array) === false) {
        return "Invalid";
    }

    for (let vote of array) {

        if (voteCount.hasOwnProperty(vote)) {
            voteCount[vote]++;
        }
        else {
            voteCount[vote] = 1;
        }
    }
    
    let haCount = voteCount["ha"];
    let naCount = voteCount["na"];
    if (haCount > naCount) {
        return true;
    }
    if (haCount == naCount) {
        return "equal";
    }
    if (haCount < naCount) {
        return false;
    }


}

let output = gonoVote(["ha", "na", "ha", "na"]);
console.log(output)
