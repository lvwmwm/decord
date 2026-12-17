// Module ID: 5587
// Function ID: 5588
// Name: cloneRegExp
// Dependencies: []

// Module 5587 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
