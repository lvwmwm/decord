// Module ID: 5460
// Function ID: 5461
// Name: cloneTypedArray
// Dependencies: [5458]

// Module 5460 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5458 */;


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
