class Student {
  constructor(fullName, studentId) {
    this.fullName = fullName;
    this.studentId = studentId;
    this.course = this.getCourse();
    this.faculty = this.getFaculty();
  }

  // Lấy khóa từ MSSV
  getCourse() {
    return "K" + this.studentId.substring(0, 2);
  }

  // Lấy khoa từ MSSV
  getFaculty() {
    let code = this.studentId.substring(2, 6);

    switch (code) {
      case "A404":
        return "Công nghệ thông tin";
      case "A401":
        return "Kế toán";
      default:
        return "Khác";
    }
  }


generateEmail() {
  let cleanName = removeVietnameseTones(this.fullName);

  let parts = cleanName.trim().toLowerCase().split(" ");
  let lastName = parts.pop();
  let initials = parts.map(p => p[0]).join("");

  return `${lastName}${initials}.${this.studentId.toLowerCase()}@hvnh.edu.vn`;
}
 
}

document.getElementById("fileInput").addEventListener("change", function (e) {
  let file = e.target.files[0];
  let reader = new FileReader();

  reader.onload = function (event) {
    let data = new Uint8Array(event.target.result);
    let workbook = XLSX.read(data, { type: "array" });

    let sheet = workbook.Sheets[workbook.SheetNames[0]];
    let json = XLSX.utils.sheet_to_json(sheet);

    renderTable(json);
  };

  reader.readAsArrayBuffer(file);
});

function removeVietnameseTones(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
}

function renderTable(data) {
  let tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  data.forEach(row => {
    let student = new Student(
      row["Họ tên"],
      row["Mã SV"]
    );

    let tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${student.fullName}</td>
      <td>${student.studentId}</td>
      <td>${student.faculty}</td>
      <td>${student.course}</td>
      <td>${student.generateEmail()}</td>
    `;

    tbody.appendChild(tr);
  });
}