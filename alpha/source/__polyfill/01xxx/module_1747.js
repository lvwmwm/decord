// Module ID: 1747
// Function ID: 1748
// Dependencies: []
// Exports: toArrayBuffer

// Module 1747

export function toArrayBuffer(__getBytesResult) {
  const buffer = __getBytesResult.buffer;
  return buffer.slice(__getBytesResult.byteOffset, __getBytesResult.byteOffset + __getBytesResult.byteLength);
}
