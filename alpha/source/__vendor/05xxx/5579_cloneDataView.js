// Module ID: 5579
// Function ID: 5580
// Name: cloneDataView
// Dependencies: [5578]

// Module 5579 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5578 */;


export default function cloneDataView(buffer, arg1) {
  const tmp = arg1;
  if (tmp) {
    buffer = cloneArrayBuffer(buffer.buffer);
  } else {
    buffer = buffer.buffer;
  }
  const constructor = new buffer.constructor(buffer, buffer.byteOffset, buffer.byteLength);
  return constructor;
};
