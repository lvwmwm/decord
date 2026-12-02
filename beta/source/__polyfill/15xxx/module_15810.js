// Module ID: 15810
// Function ID: 15811
// Dependencies: [15811, 15825]

// Module 15810
import _mod15811 from "module_15811" /* 15811 */;
import _mod15825 from "module_15825" /* 15825 */;


export default (arg0) => {
  const tmp = _mod15811(arg0, "string");
  let text = tmp;
  if (!_mod15825(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
