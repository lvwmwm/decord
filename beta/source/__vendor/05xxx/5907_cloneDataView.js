// Module ID: 5907
// Function ID: 5908
// Name: cloneDataView
// Dependencies: [5906]

// Module 5907 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5906 */;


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
