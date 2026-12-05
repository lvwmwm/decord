// Module ID: 19411
// Function ID: 19412
// Name: snowballStemmer
// Dependencies: [19412, 2]
// Exports: snowballStem

// Module 19411 (snowballStemmer)
import stem from "stem" /* 19412 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
