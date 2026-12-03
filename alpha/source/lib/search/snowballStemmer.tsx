// Module ID: 19573
// Function ID: 19574
// Name: snowballStemmer
// Dependencies: [19574, 2]
// Exports: snowballStem

// Module 19573 (snowballStemmer)
import stem from "stem" /* 19574 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
