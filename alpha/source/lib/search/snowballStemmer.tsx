// Module ID: 19457
// Function ID: 19458
// Name: snowballStemmer
// Dependencies: [19458, 2]
// Exports: snowballStem

// Module 19457 (snowballStemmer)
import stem from "stem" /* 19458 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
