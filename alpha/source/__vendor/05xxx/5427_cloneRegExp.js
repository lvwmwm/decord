// Module ID: 5427
// Function ID: 5428
// Name: cloneRegExp
// Dependencies: []

// Module 5427 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
