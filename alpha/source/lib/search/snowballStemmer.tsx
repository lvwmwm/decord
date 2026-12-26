// Module ID: 20009
// Function ID: 20010
// Name: snowballStemmer
// Dependencies: [20010, 2]
// Exports: snowballStem

// Module 20009 (snowballStemmer)
import stem from "stem" /* 20010 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
