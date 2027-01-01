// Module ID: 20082
// Function ID: 20083
// Name: snowballStemmer
// Dependencies: [20083, 2]
// Exports: snowballStem

// Module 20082 (snowballStemmer)
import stem from "stem" /* 20083 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
