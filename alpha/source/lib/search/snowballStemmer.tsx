// Module ID: 19412
// Function ID: 19413
// Name: snowballStemmer
// Dependencies: [19413, 2]
// Exports: snowballStem

// Module 19412 (snowballStemmer)
import stem from "stem" /* 19413 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
