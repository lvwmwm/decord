// Module ID: 5563
// Function ID: 5564
// Name: cloneTypedArray
// Dependencies: [5561]

// Module 5563 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5561 */;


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
