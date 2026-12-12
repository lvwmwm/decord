// Module ID: 5511
// Function ID: 5512
// Name: cloneTypedArray
// Dependencies: [5509]

// Module 5511 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5509 */;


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
