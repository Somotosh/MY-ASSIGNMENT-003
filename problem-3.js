function finalScore(omr) {
    if( typeof omr !=="object"|| Array.isArray(omr) === true||omr.right + omr.wrong + omr.skip > 100){
        return "Invalid"
    }
    let total =0;
    let rightMark = total + omr.right * 1;
    let wrongMark =  omr.wrong * 0.5 - total ;
    
    let correctAnswer = rightMark - wrongMark;
    // let skipMark = total - omr.skip;


   return Math.round(correctAnswer);

   


}

let output = finalScore( { right: 67, wrong: 23, skip: 10 } );
console.log(output);

