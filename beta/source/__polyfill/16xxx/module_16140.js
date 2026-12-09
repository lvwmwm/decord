// Module ID: 16140
// Function ID: 16141
// Dependencies: [16141]

// Module 16140
import _mod16141 from "module_16141" /* 16141 */;


export default !_mod16141(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
