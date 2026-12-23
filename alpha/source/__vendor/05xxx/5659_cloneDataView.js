// Module ID: 5659
// Function ID: 5660
// Name: cloneDataView
// Dependencies: [5658]

// Module 5659 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5658 */;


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
