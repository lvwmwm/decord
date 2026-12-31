// Module ID: 20076
// Function ID: 20077
// Name: snowballStemmer
// Dependencies: [20077, 2]
// Exports: snowballStem

// Module 20076 (snowballStemmer)
import stem from "stem" /* 20077 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
