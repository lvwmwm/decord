// Module ID: 19462
// Function ID: 19463
// Name: snowballStemmer
// Dependencies: [19463, 2]
// Exports: snowballStem

// Module 19462 (snowballStemmer)
import stem from "stem" /* 19463 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
