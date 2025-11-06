let year = Number(prompt("Năm bạn muốn tìm"));
if (year % 4 === 0 && year % 100 !== 0) {
  alert(`${year} Nam nhuan`);
} else {
  alert(`${year} Nam khong nhuan`);
}
