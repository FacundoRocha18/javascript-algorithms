export const binarySearch = (arr: number[], target: number): number => {
	if (arr.length === 0) return -1;

	let low = 0;
	let high = arr.length - 1;

	while (low <= high) {
		let mid = Math.floor((low + high) / 2);

		if (arr[mid] === target) return mid;

		if (target < arr[mid]) {
			high = mid - 1;
		}

		if (target > arr[mid]) {
			low = mid + 1;
		}
	}

	return -1;
}