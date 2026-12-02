function checkMonotonicArray(arr) {
  const ASC = 0;
  const DSC = 1;
  let mode = null;

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      if (mode === null) {
        mode = DSC;
      }
      else if (mode !== DSC) {
        return false;
      }
    } else if (arr[i] < arr[i + 1]) {
      if (mode === null) {
        mode = ASC;
      }
      else if (mode !== ASC) {
        return false;
      }
    }
  }
  return true;
}

const result = checkMonotonicArray([6, 5, 4, 4]);
console.log(result);
