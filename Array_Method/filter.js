const ages = [32, 33, 16, 40];


function checkAdult(age) {
  return age >= 18;
}

const result = ages.filter(checkAdult);

console.log("Filter : -",result);