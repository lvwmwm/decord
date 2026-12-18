// Module ID: 16535
// Function ID: 16536
// Dependencies: [16536, 16550]

// Module 16535
import _mod16536 from "module_16536" /* 16536 */;
import _mod16550 from "module_16550" /* 16550 */;


export default (arg0) => {
  const tmp = _mod16536(arg0, "string");
  let text = tmp;
  if (!_mod16550(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
