// Module ID: 5662
// Function ID: 5663
// Name: cloneTypedArray
// Dependencies: [5660]

// Module 5662 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5660 */;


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
