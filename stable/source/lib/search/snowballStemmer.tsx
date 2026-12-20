// Module ID: 19660
// Function ID: 19661
// Name: snowballStemmer
// Dependencies: [19661, 2]
// Exports: snowballStem

// Module 19660 (snowballStemmer)
import stem from "stem" /* 19661 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
