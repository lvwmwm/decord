// Module ID: 5564
// Function ID: 5565
// Name: cloneRegExp
// Dependencies: []

// Module 5564 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
