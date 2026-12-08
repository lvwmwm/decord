// Module ID: 5461
// Function ID: 5462
// Name: cloneTypedArray
// Dependencies: [5459]

// Module 5461 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5459 */;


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
