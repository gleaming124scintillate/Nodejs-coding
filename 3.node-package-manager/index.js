const lodash = require("lodash");
const arr = ["ram", "gopal", "ashu", "chintu"];
const result = lodash.map(arr, lodash.upperCase);
console.log(result);
console.log(typeof lodash);
