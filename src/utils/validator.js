export function validateObjectKeys(object, keys) {
    const objectKeys = Object.keys(object);
    var presentKeys = 0;
    for (let i = 0; i < keys.length; i++){
        const isPresent = objectKeys.includes(keys[i]);
        if (isPresent) {
            presentKeys++;
        }
    }
    return keys.length === presentKeys;
}


export function isGreaterThanZero(value) {
    if (!isValidNumber(value)) return false;
    return value > 0;
}

export function isValidNumber(value) {
    return typeof value === 'number';
}