const arr = [4, 8, 9, 0, 3, 12, 7, 37, 45, 1, 6, 7];
console.log(arr);
let agent;
let index;
const sort = function (arr) {
    for (let i = 0; i < arr.length; i++) {
        let min = arr[i];
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < min) {
                min = arr[j];
                index = j;
            }
        }
        if (arr[i] !== min) {
            agent = arr[i];
            arr[i] = min;
            arr[index] = agent;
        }
    }
}
sort(arr);
console.log(arr);