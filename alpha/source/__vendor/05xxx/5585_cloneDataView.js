// Module ID: 5585
// Function ID: 5586
// Name: cloneDataView
// Dependencies: [5584]

// Module 5585 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5584 */;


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
