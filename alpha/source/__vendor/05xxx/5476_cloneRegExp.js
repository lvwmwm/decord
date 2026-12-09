// Module ID: 5476
// Function ID: 5477
// Name: cloneRegExp
// Dependencies: []

// Module 5476 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
