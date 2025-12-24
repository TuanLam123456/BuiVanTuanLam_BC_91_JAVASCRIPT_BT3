import {
  tinhTongSoDuong,
  demSoDuong,
  timSoNhoNhat,
  timSoDuongNhoNhat,
  timSoChanCuoiCung,
  doiChoTrongMang,
  sapXepTheoThuTuTangDan,
  soNguyenToDauTien,
  demSoNguyen,
  soSanhAmDuong
} from "../util/method.js";

let KQArray = [];
// Lấy kết quả mảng
document.querySelector("#btnNhapVaoMang").onclick = (e) => {
  e.preventDefault();
  // Input:
  let inputN = +document.querySelector("#inputN").value;
  // Output:
  let outputHTML = "";
  // Process:
  KQArray.push(inputN);
  // In ra màn hình
  outputHTML = `[${KQArray}]`;
  document.querySelector("#KQMang").innerHTML = outputHTML;
};

// Bài tập 1
{
  document.querySelector("#btnBT1").onclick = (e) => {
    e.preventDefault();
    // Output
    let tongSoDuong = 0;
    // Process:
    tongSoDuong = tinhTongSoDuong(KQArray);
    // In ra màn hình:
    document.querySelector(
      "#KqBT1"
    ).innerHTML = `Tổng số dương: ${tongSoDuong}`;
  };
}

// Bài tập 2
{
  document.querySelector("#btnBT2").onclick = (e) => {
    e.preventDefault();
    // Output
    let soLuongSoDuong = 0;
    // Process
    soLuongSoDuong = demSoDuong(KQArray);
    // In ra màn hình:
    document.querySelector(
      "#KqBT2"
    ).innerHTML = `Số lượng số dương: ${soLuongSoDuong}`;
  };
}

// Bài tập 3
{
  document.querySelector("#btnBT3").onclick = (e) => {
    e.preventDefault();
    // Output
    let minNumber = 0;
    // Process
    minNumber = timSoNhoNhat(KQArray);
    // In ra màn hình:
    document.querySelector("#KqBT3").innerHTML = `Số nhỏ nhất: ${minNumber}`;
  };
}

// Bài tập 4
{
  document.querySelector("#btnBT4").onclick = (e) => {
    e.preventDefault();
    // Output
    let minNumber = 0;
    // Process
    minNumber = timSoDuongNhoNhat(KQArray);
    // In ra màn hình:
    document.querySelector(
      "#KqBT4"
    ).innerHTML = `Số dương nhỏ nhất: ${minNumber}`;
  };
}

// Bài tập 5
{
  document.querySelector("#btnBT5").onclick = (e) => {
    e.preventDefault();
    // Output
    let lastEven = 0;
    // Process
    lastEven = timSoChanCuoiCung(KQArray);
    // In ra màn hình:
    document.querySelector(
      "#KqBT5"
    ).innerHTML = `Số chẵn cuối cùng: ${lastEven}`;
  };
}

// Bài tập 6
{
  document.querySelector("#btnBT6").onclick = (e) => {
    e.preventDefault();

    // Input
    let i = Number(document.querySelector("#viTri1").value);
    let j = Number(document.querySelector("#viTri2").value);

    // Process
    let ketQua = doiChoTrongMang(KQArray, i, j);

    // Output
    if (ketQua === null) {
      document.querySelector("#KqBT6").innerHTML = "Vị trí nhập không hợp lệ!";
    } else {
      document.querySelector(
        "#KqBT6"
      ).innerHTML = `Mảng sau khi đổi chỗ: [${ketQua}]`;
    }
  };
}

// Bài tập 7:
{
  document.querySelector("#btnBT7").onclick = (e) => {
    // Output:
    let strHTML = "";
    // Process:
    KQArray = sapXepTheoThuTuTangDan(KQArray);
    strHTML = `[${KQArray}]`;
    // Render:
    document.querySelector(
      "#KqBT7"
    ).innerHTML = `Mảng sau khi sắp xếp: ${strHTML}`;
  };
}

// Bài tập 8:
{
  document.querySelector("#btnBT8").onclick = (e) => {
    // Output:
    let strHTML = "";
    // Process:
    let SNT = soNguyenToDauTien(KQArray);
    strHTML = `[${SNT}]`;
    // Render:
    document.querySelector(
      "#KqBT8"
    ).innerHTML = `Số nguyên tố đầu tiên: ${strHTML}`;
  };
}

// Bài tập 9:
{
  let mangSoThuc = [];
  document.querySelector("#btnNhapMangSoThuc").onclick = (e) => {
    e.preventDefault();

    let soThuc = Number(document.querySelector("#inputSoThuc").value);

    mangSoThuc.push(soThuc);

    document.querySelector(
      "#KQMangSoThuc"
    ).innerHTML = `Mảng số thực: [${mangSoThuc}]`;
  };

  document.querySelector("#btnBT9").onclick = (e) => {
    e.preventDefault();

    let count = demSoNguyen(mangSoThuc);

    document.querySelector(
      "#KqBT9"
    ).innerHTML = `Số lượng số nguyên trong mảng: ${count}`;
  };
}

// Bài tập 10:
{
  document.querySelector("#btnBT10").onclick = (e) => {
    // Output:
    let strHTML = "";
    // Process:
    let KQ = soSanhAmDuong(KQArray);
    strHTML = `[${KQ}]`;
    // Render:
    document.querySelector(
      "#KqBT10"
    ).innerHTML = `${strHTML}`;
  };
}