const ages = [32, 33, 45, 40];

function checkAge(age) {
  return age > 18;
}

const every = ages.every(checkAge);

console.log("Every : -",every);


const agess = [32, 33, 16, 40];

function checkAge(age) {
  return age > 18;
}

const everys = agess.every(checkAge);

console.log("Every : -",everys);