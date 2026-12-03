// Module ID: 5426
// Function ID: 5427
// Name: cloneTypedArray
// Dependencies: [5424]

// Module 5426 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5424 */;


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
