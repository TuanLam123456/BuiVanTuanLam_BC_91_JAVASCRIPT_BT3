// Bài 1:
export const tinhTongSoDuong = (array) => {
  // Output:
  let tong = 0;
  let positiveArray = [];
  for (let number of array) {
    if (number > 0) {
      positiveArray.push(number);
    }
  }
  for (let positive of positiveArray) {
    tong += positive;
  }
  return tong;
};

// Bài 2:
export const demSoDuong = (array) => {
  // Output:
  let count = 0;
  for (let number of array) {
    if (number > 0) {
      count++;
    }
  }
  return count;
};

// Bài 3:
export const timSoNhoNhat = (array) => {
  // Output:
  let min = array[0];
  for (let index in array) {
    if (array[index] < min) {
      min = array[index];
    }
  }
  return min;
};

// Bài 4:
export const timSoDuongNhoNhat = (array) => {
  // Output:
  let positiveArray = [];
  for (let number of array) {
    if (number > 0) {
      positiveArray.push(number);
    }
  }
  if (positiveArray.length == 0) return -1;
  let min = positiveArray[0];
  for (let index in positiveArray) {
    if (positiveArray[index] < min) {
      min = positiveArray[index];
    }
  }
  return min;
};

// Bài 5:
export const timSoChanCuoiCung = (array) => {
  // Output:
  let evenArray = [];
  let soChanCuoiCung = 0;
  for (let number of array) {
    if (number % 2 == 0) {
      evenArray.push(number);
    }
  }
  if (evenArray.length == 0) return -1;
  soChanCuoiCung = evenArray[evenArray.length - 1];
  return soChanCuoiCung;
};

// Bài 6:
export const doiChoTrongMang = (array, i, j) => {
  if (i < 0 || j < 0 || i >= array.length || j >= array.length) {
    return null;
  }

  let temp = array[i];
  array[i] = array[j];
  array[j] = temp;

  return array;
};

// Bài 7:
export const sapXepTheoThuTuTangDan = (array) => {
  // Output:
  let arraySort = [];
  arraySort = _.orderBy(array, [], ["asc"]);
  return arraySort;
};

// Bài 8:
function isPrime(n) {
  // Numbers less than 2 are not prime
  if (n < 2) {
    return false;
  }

  let soChia = 2;

  // Check divisors from 2 to sqrt(n)
  while (soChia <= Math.sqrt(n)) {
    if (n % soChia === 0) {
      return false; // Not prime
    }
    soChia++;
  }

  return true; // Prime
}

export const soNguyenToDauTien = (array) => {
  // output:
  let soNguyenTo = 0;
  for (let num of array) {
    if (isPrime(num)) {
      soNguyenTo = num;
      break;
    }
  }
  return soNguyenTo;
};

// Bài 9:
export const demSoNguyen = (array) => {
  let count = 0;

  for (let number of array) {
    if (Number.isInteger(number)) {
      count++;
    }
  }

  return count;
};

// Bài 10:
export const soSanhAmDuong = (array) => {
  let countDuong = 0;
  let countAm = 0;

  for (let num of array) {
    if (num > 0) {
      countDuong++;
    } else if (num < 0) {
      countAm++;
    }
    // Zeroes are ignored in this logic
  }

  if (countDuong > countAm) {
    return `Số lượng số dương (${countDuong}) > Số lượng số âm (${countAm})`;
  } else if (countAm > countDuong) {
    return `Số lượng số dương (${countDuong}) < Số lượng số âm (${countAm})`;
  } else {
    return `Số lượng số dương và số âm bằng nhau (${countDuong})`;
  }
};
