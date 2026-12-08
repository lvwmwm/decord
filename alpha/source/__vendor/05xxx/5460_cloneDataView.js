// Module ID: 5460
// Function ID: 5461
// Name: cloneDataView
// Dependencies: [5459]

// Module 5460 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5459 */;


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
