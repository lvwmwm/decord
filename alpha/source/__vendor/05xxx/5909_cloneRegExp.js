// Module ID: 5909
// Function ID: 5910
// Name: cloneRegExp
// Dependencies: []

// Module 5909 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
