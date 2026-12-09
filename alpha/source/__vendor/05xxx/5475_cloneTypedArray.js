// Module ID: 5475
// Function ID: 5476
// Name: cloneTypedArray
// Dependencies: [5473]

// Module 5475 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5473 */;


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
