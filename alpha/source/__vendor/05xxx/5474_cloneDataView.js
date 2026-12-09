// Module ID: 5474
// Function ID: 5475
// Name: cloneDataView
// Dependencies: [5473]

// Module 5474 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5473 */;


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
