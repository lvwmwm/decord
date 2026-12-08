// Module ID: 19470
// Function ID: 19471
// Name: snowballStemmer
// Dependencies: [19471, 2]
// Exports: snowballStem

// Module 19470 (snowballStemmer)
import stem from "stem" /* 19471 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
