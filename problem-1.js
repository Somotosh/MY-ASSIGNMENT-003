
function newPrice(currentPrice , discount ) {
    // console.log(currentPrice,discount)
    let price = (currentPrice * discount) / 100;
    let totalPrice = currentPrice - price;
    if(discount >100 || discount < 0){
        return "Invalid" 
    }
    if(typeof currentPrice !== "number" || typeof discount !== "number"){
        return "Invalid"
    }
    return totalPrice.toFixed(3);
          
}

let output = newPrice(2000,-);
console.log(output)
