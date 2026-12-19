// Module ID: 5562
// Function ID: 5563
// Name: cloneDataView
// Dependencies: [5561]

// Module 5562 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5561 */;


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
