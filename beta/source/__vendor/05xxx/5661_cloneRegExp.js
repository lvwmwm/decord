// Module ID: 5661
// Function ID: 5662
// Name: cloneRegExp
// Dependencies: []

// Module 5661 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
