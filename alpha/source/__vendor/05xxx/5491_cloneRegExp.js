// Module ID: 5491
// Function ID: 5492
// Name: cloneRegExp
// Dependencies: []

// Module 5491 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
