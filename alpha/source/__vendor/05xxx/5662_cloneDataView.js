// Module ID: 5662
// Function ID: 5663
// Name: cloneDataView
// Dependencies: [5661]

// Module 5662 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5661 */;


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
