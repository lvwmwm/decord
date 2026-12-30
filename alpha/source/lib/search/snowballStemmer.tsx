// Module ID: 20064
// Function ID: 20065
// Name: snowballStemmer
// Dependencies: [20065, 2]
// Exports: snowballStem

// Module 20064 (snowballStemmer)
import stem from "stem" /* 20065 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
