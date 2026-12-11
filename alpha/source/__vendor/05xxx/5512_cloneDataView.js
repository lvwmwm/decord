// Module ID: 5512
// Function ID: 5513
// Name: cloneDataView
// Dependencies: [5511]

// Module 5512 (cloneDataView)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5511 */;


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
