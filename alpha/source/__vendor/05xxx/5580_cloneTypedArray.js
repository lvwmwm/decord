// Module ID: 5580
// Function ID: 5581
// Name: cloneTypedArray
// Dependencies: [5578]

// Module 5580 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5578 */;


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
