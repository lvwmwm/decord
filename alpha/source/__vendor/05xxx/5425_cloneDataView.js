// Module ID: 5425
// Function ID: 5426
// Name: cloneDataView
// Dependencies: [5424]

// Module 5425 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5424 */;


export default function cloneDataView(buffer, arg1) {
  const tmp = arg1;
  if (tmp) {
    buffer = cloneArrayBuffer(buffer.buffer);
  } else {
    buffer = buffer.buffer;
  }
  const constructor = new buffer.constructor(buffer, buffer.byteOffset, buffer.byteLength);
  return constructor;
};
