export function createID(prefix = 'pos', length = 8) {
    const possibleCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890'
    const generatedID = [];

    for (let i = 0; i < length; i++){
        const randomNumber = Math.random();
        const percentage = randomNumber * 100;
        const baseValue = Math.floor((percentage / 100) * 62);
        generatedID.push(possibleCharacters[baseValue])
    }
    return prefix + "_" + generatedID.join('');
} 