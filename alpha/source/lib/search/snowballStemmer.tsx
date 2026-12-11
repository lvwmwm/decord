// Module ID: 19600
// Function ID: 19601
// Name: snowballStemmer
// Dependencies: [19601, 2]
// Exports: snowballStem

// Module 19600 (snowballStemmer)
import stem from "stem" /* 19601 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
