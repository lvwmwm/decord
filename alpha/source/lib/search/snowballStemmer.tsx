// Module ID: 19991
// Function ID: 19992
// Name: snowballStemmer
// Dependencies: [19992, 2]
// Exports: snowballStem

// Module 19991 (snowballStemmer)
import stem from "stem" /* 19992 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
