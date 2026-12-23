// Module ID: 5661
// Function ID: 5662
// Name: cloneDataView
// Dependencies: [5660]

// Module 5661 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5660 */;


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
