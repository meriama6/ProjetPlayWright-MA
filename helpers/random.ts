//Retourn un nom unique, ex : "Client-17351284748"
export function uniqueName(prefix: string): string {
    return prefix + '-' + Date.now();

}

export function uniqueLastName(prefix: string): string {
    return prefix + '-' + Date.now();
}   

//console.log(uniqueName('Client'));
//console.log(uniqueLastName('Client'));


//Retourne un code postal à 5 chiffres, ex "76543"
export function randomPostalCode(): string {
    const number = Math.floor(1000 + Math.random() *90000);
    return number.toString();
}

console.log(randomPostalCode());