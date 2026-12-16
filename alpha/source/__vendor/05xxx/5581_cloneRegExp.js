// Module ID: 5581
// Function ID: 5582
// Name: cloneRegExp
// Dependencies: []

// Module 5581 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
