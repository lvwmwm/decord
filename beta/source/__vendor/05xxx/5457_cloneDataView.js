// Module ID: 5457
// Function ID: 5458
// Name: cloneDataView
// Dependencies: [5456]

// Module 5457 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5456 */;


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
