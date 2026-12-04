// Module ID: 5490
// Function ID: 5491
// Name: cloneTypedArray
// Dependencies: [5488]

// Module 5490 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5488 */;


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
