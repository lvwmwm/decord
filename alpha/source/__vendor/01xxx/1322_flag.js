// Module ID: 1322
// Function ID: 1323
// Name: flag
// Dependencies: []

// Module 1322 (flag)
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
