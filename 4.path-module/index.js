const path = require("path");
// path.dirname()
console.log(
  "this method extract the direcotorypath(folder path) -> :",
  path.dirname(__filename),
);

// path.basename()
console.log(
  "this method extract the very last part -> :",
  path.basename(__filename),
);

// path.extname()
console.log("this method extract extention  -> :", path.extname(__filename));

// path.join()
console.log(
  "this method combine the relative paths -> :",
  path.join("/users", "node", "my-project"),
);

// path.resolve()
const resolve = path.resolve("/users", "node", "my-project");
console.log("this method give full absolute path -> -> :", resolve);

// path.normalize()

const normalize = path.normalize("/user/.documents/../node");
console.log("this method cleaned up the path -> :", normalize);


// the out should be like this

// this method extract the direcotorypath(folder path) -> : C:\Users\Night_User\Desktop\NODE-JS\4.path-module
// this method extract the very last part -> : index.js
// this method extract extention  -> : .js
// this method combine the relative paths -> : \users\node\my-project
// this method give full absolute path -> -> : C:\users\node\my-project
// this method cleaned up the path -> : \user\node