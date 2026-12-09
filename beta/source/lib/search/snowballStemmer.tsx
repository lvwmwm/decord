// Module ID: 19451
// Function ID: 19452
// Name: snowballStemmer
// Dependencies: [19452, 2]
// Exports: snowballStem

// Module 19451 (snowballStemmer)
import stem from "stem" /* 19452 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
