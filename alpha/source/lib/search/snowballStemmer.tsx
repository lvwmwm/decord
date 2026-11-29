// Module ID: 19033
// Function ID: 19034
// Name: snowballStemmer
// Dependencies: [19034, 2]
// Exports: snowballStem

// Module 19033 (snowballStemmer)
import stem from "stem" /* 19034 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
