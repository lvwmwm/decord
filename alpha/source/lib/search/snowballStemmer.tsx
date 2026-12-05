// Module ID: 19643
// Function ID: 19644
// Name: snowballStemmer
// Dependencies: [19644, 2]
// Exports: snowballStem

// Module 19643 (snowballStemmer)
import stem from "stem" /* 19644 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
