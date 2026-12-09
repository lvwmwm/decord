// Module ID: 1480
// Function ID: 1481
// Name: isBuffer
// Dependencies: []

// Module 1480 (isBuffer)

export default function isBuffer(copy) {
  return copy && typeof copy === "object" && typeof copy.copy === "function" && typeof copy.fill === "function" && typeof copy.readUInt8 === "function";
};
