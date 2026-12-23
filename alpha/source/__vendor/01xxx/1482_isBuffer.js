// Module ID: 1482
// Function ID: 1483
// Name: isBuffer
// Dependencies: []

// Module 1482 (isBuffer)

export default function isBuffer(copy) {
  return copy && typeof copy === "object" && typeof copy.copy === "function" && typeof copy.fill === "function" && typeof copy.readUInt8 === "function";
};
