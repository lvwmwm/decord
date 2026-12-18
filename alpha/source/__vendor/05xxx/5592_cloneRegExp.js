// Module ID: 5592
// Function ID: 5593
// Name: cloneRegExp
// Dependencies: []

// Module 5592 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
