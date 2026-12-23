// Module ID: 19993
// Function ID: 19994
// Name: snowballStemmer
// Dependencies: [19994, 2]
// Exports: snowballStem

// Module 19993 (snowballStemmer)
import stem from "stem" /* 19994 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
