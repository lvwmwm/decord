// Module ID: 5510
// Function ID: 5511
// Name: cloneRegExp
// Dependencies: []

// Module 5510 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
