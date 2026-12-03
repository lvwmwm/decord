// Module ID: 1745
// Function ID: 1746
// Dependencies: []
// Exports: toArrayBuffer

// Module 1745

export function toArrayBuffer(__getBytesResult) {
  const buffer = __getBytesResult.buffer;
  return buffer.slice(__getBytesResult.byteOffset, __getBytesResult.byteOffset + __getBytesResult.byteLength);
}
