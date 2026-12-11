// Module ID: 5508
// Function ID: 5509
// Name: cloneDataView
// Dependencies: [5507]

// Module 5508 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5507 */;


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
