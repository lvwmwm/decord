// Module ID: 1323
// Function ID: 1324
// Name: flag
// Dependencies: []

// Module 1323 (flag)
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
