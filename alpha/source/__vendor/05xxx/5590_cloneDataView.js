// Module ID: 5590
// Function ID: 5591
// Name: cloneDataView
// Dependencies: [5589]

// Module 5590 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5589 */;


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
