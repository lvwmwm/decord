// Module ID: 5459
// Function ID: 5460
// Name: cloneRegExp
// Dependencies: []

// Module 5459 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
