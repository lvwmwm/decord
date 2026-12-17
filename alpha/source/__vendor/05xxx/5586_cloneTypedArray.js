// Module ID: 5586
// Function ID: 5587
// Name: cloneTypedArray
// Dependencies: [5584]

// Module 5586 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5584 */;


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
