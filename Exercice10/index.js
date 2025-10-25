//votre code ici
function printNumbers(n) {
    const parsedNumber = parseInt(n, 10);
    
    if (isNaN(parsedNumber) || parsedNumber < 1) {
        throw new Error("L'argument doit être un nombre entier positif.");
    }
    
    const numbers = [];
    for (let i = 1; i <= parsedNumber; i++) {
        numbers.push(i);
    }
    
    return numbers.join(" ");
    }
export default printNumbers
