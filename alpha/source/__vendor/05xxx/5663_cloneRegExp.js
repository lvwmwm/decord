// Module ID: 5663
// Function ID: 5664
// Name: cloneRegExp
// Dependencies: []

// Module 5663 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
