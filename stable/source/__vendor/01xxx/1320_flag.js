// Module ID: 1320
// Function ID: 1321
// Name: flag
// Dependencies: []

// Module 1320 (flag)
let flag = tmp;
if (flag) {
  try {
    Object.defineProperty || false({}, "a", { value: 1 });
    flag = tmp;
  } catch (err) {
    flag = false;
  }
}

export default flag;
