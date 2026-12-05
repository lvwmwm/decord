// Module ID: 5458
// Function ID: 5459
// Name: cloneTypedArray
// Dependencies: [5456]

// Module 5458 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5456 */;


export default function cloneTypedArray(buffer, arg1) {
  const tmp = arg1;
  if (tmp) {
    buffer = cloneArrayBuffer(buffer.buffer);
  } else {
    buffer = buffer.buffer;
  }
  const constructor = new buffer.constructor(buffer, buffer.byteOffset, buffer.length);
  return constructor;
};
