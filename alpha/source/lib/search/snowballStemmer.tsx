// Module ID: 19661
// Function ID: 19662
// Name: snowballStemmer
// Dependencies: [19662, 2]
// Exports: snowballStem

// Module 19661 (snowballStemmer)
import stem from "stem" /* 19662 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
