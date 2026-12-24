// Module ID: 20007
// Function ID: 20008
// Name: snowballStemmer
// Dependencies: [20008, 2]
// Exports: snowballStem

// Module 20007 (snowballStemmer)
import stem from "stem" /* 20008 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
