function analyzeText(str) {
    if(typeof str !== "string" || str == ""){
        return "Invalid";
    }

    let totalWords = str.split(" ");
    let longWords = "null";
    for (let totalWord of totalWords) {
        if (totalWord.length > longWords.length) {
            longWords = totalWord;

        }

    }
    let words = totalWords.join("");
    let word = words.length;


    // console.log(words)
    return {
        longwords: longWords,
        token: word
    }
}

let output = analyzeText(" ");
console.log(output);

