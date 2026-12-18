// Module ID: 19904
// Function ID: 19905
// Name: snowballStemmer
// Dependencies: [19905, 2]
// Exports: snowballStem

// Module 19904 (snowballStemmer)
import stem from "stem" /* 19905 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
