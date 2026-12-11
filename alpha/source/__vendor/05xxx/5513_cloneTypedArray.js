// Module ID: 5513
// Function ID: 5514
// Name: cloneTypedArray
// Dependencies: [5511]

// Module 5513 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5511 */;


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
