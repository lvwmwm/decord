// Module ID: 5514
// Function ID: 5515
// Name: cloneRegExp
// Dependencies: []

// Module 5514 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
