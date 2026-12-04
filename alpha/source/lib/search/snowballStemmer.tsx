// Module ID: 19642
// Function ID: 19643
// Name: snowballStemmer
// Dependencies: [19643, 2]
// Exports: snowballStem

// Module 19642 (snowballStemmer)
import stem from "stem" /* 19643 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
