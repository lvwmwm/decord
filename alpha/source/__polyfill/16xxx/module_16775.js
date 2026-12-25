// Module ID: 16775
// Function ID: 16776
// Dependencies: [16773]

// Module 16775
import _mod16773 from "module_16773" /* 16773 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16773(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
