// Module ID: 20014
// Function ID: 20015
// Name: snowballStemmer
// Dependencies: [20015, 2]
// Exports: snowballStem

// Module 20014 (snowballStemmer)
import stem from "stem" /* 20015 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
