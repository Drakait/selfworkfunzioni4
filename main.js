

function Palindroma(str) {

  let cleaned = str.replace(/\W/g, "").toLowerCase();

  let reversed = cleaned.split("").reverse().join("");

  return cleaned === reversed;
}

//  se volessimo personalizzare l'output che non sia solo un valore booleano ...
// function Palindroma(str) {
//   let cleaned = str.replace(/\W/g, "").toLowerCase();
//   let reversed = cleaned.split("").reverse().join("");

//   if (cleaned === reversed) {
//     return "La stringa è palindroma";
//   }else {
//     return "La stringa non è palindroma";
//   }
// }

console.log(Palindroma('topo'));
console.log(Palindroma('anna'));
console.log(Palindroma('otto'));
console.log(Palindroma('roma'));
console.log(Palindroma('i tOpi noN AveVaNo nipotI'));
console.log(Palindroma('i topi non avevano nipoti'));