// Module ID: 19460
// Function ID: 19461
// Name: snowballStemmer
// Dependencies: [19461, 2]
// Exports: snowballStem

// Module 19460 (snowballStemmer)
import stem from "stem" /* 19461 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
