// Module ID: 19648
// Function ID: 19649
// Name: snowballStemmer
// Dependencies: [19649, 2]
// Exports: snowballStem

// Module 19648 (snowballStemmer)
import stem from "stem" /* 19649 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
