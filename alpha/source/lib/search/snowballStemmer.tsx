// Module ID: 19863
// Function ID: 19864
// Name: snowballStemmer
// Dependencies: [19864, 2]
// Exports: snowballStem

// Module 19863 (snowballStemmer)
import stem from "stem" /* 19864 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
