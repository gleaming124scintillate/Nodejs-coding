// module.exports
// require

const firstmodule = require("./first-module");
console.log(firstmodule.add(10, 20));
console.log(firstmodule.sub(10, 20));
console.log(firstmodule.mul(10, 20));

try {
  console.log("trying to divide with 0");
  let result = firstmodule.div(10, 0);
} catch (error) {
  console.log("caught an error", error.message);
}

