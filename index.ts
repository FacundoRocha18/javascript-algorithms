import { binarySearch } from './src/binary-search';
import { test } from './src/test';

const target = 5;

test(binarySearch([1, 2, 3, 4, 5, 6], target), 4); // 4, Successfully found the target
test(binarySearch([1, 2, 3, 4], target), -1); // -1, Not Found in input array
test(binarySearch([], target), -1); // -1, Input array is empty