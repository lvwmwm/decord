// Module ID: 5664
// Function ID: 5665
// Name: cloneRegExp
// Dependencies: []

// Module 5664 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
