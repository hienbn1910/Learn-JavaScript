const fullName = "Nguyễn Ngọc Hiển";
const birthYear = 2005;
let isStudent = false;

const today = new Date();
const currentYear = today.getFullYear();
const age = currentYear - birthYear;

console.log(currentYear, typeof currentYear); // 2025

if(age >= 18 && age <= 22) {
    isStudent = true;
}

const intro = `Tên: ${fullName}
Tuổi: ${age}
Sinh viên: ${isStudent ? "Có" : "Không"}`;

console.log(intro);
