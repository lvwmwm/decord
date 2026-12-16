// Module ID: 5459
// Function ID: 5460
// Name: cloneDataView
// Dependencies: [5458]

// Module 5459 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5458 */;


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
