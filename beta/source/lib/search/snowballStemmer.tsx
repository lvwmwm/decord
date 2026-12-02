// Module ID: 19090
// Function ID: 19091
// Name: snowballStemmer
// Dependencies: [19091, 2]
// Exports: snowballStem

// Module 19090 (snowballStemmer)
import stem from "stem" /* 19091 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
