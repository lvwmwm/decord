// Module ID: 20008
// Function ID: 20009
// Name: snowballStemmer
// Dependencies: [20009, 2]
// Exports: snowballStem

// Module 20008 (snowballStemmer)
import stem from "stem" /* 20009 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
