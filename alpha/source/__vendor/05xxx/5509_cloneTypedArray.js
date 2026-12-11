// Module ID: 5509
// Function ID: 5510
// Name: cloneTypedArray
// Dependencies: [5507]

// Module 5509 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5507 */;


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
