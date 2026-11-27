function checkNumber(value, label) {
  if (value === "") {
    throw new Error(label + " cannot be empty");
  }
  const number = Number(value);
  if (isNaN(number) || number < 0 || number > 100) {
    throw new Error(label + " must be between 0 and 100");
  }
  return number;
}

class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  get name() {
    return this.#name;
  }

  set name(value) {
    if (value.trim() === "") {
      throw new Error("Student name cannot be empty");
    }
    this.#name = value.trim();
  }

  get grade1() {
    return this.#grade1;
  }

  set grade1(value) {
    this.#grade1 = checkNumber(value, "Grade of subject 1");
  }

  get grade2() {
    return this.#grade2;
  }

  set grade2(value) {
    this.#grade2 = checkNumber(value, "Grade of subject 2");
  }

  get grade3() {
    return this.#grade3;
  }

  set grade3(value) {
    this.#grade3 = checkNumber(value, "Grade of subject 3");
  }

  get attendance() {
    return this.#attendance;
  }

  set attendance(value) {
    this.#attendance = checkNumber(value, "Attendance percentage");
  }

  getAverage() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

const studentsList = [];

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const committeeBtn = document.getElementById("committeeBtn");
const errorBox = document.getElementById("errorBox");
const studentsContainer = document.getElementById("studentsContainer");
const reportContainer = document.getElementById("reportContainer");

addBtn.onclick = function () {
  try {
    const student = new Student(
      nameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );

    studentsList.push(student);

    const item = document.createElement("div");
    item.className = "student-item";
    item.textContent = student.name;
    studentsContainer.appendChild(item);

    errorBox.textContent = "";
    nameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
  } catch (error) {
    errorBox.textContent = error.message;
  }
};

committeeBtn.onclick = function () {
  const struggling = studentsList.filter(function (student) {
    const average = student.getAverage();
    return average >= 40 && average <= 49;
  });

  const adjusted = struggling.map(function (student) {
    return {
      name: student.name,
      average: student.getAverage() + 5
    };
  });

  const total = adjusted.reduce(function (sum, student) {
    return sum + student.average;
  }, 0);

  let overall = 0;
  if (adjusted.length > 0) {
    overall = total / adjusted.length;
  }

  if (adjusted.length === 0) {
    reportContainer.innerHTML = `
      <div class="report-box">
        <p class="mb-0">No struggling students were found.</p>
      </div>
    `;
    return;
  }

  const namesList = adjusted.map(function (student) {
    return `<li>${student.name} - ${student.average.toFixed(2)}</li>`;
  }).join("");

  reportContainer.innerHTML = `
    <div class="report-box">
      <p>Number of struggling students: <strong>${adjusted.length}</strong></p>
      <ul>${namesList}</ul>
      <p class="mb-0">Overall average after leniency: <strong>${overall.toFixed(2)}</strong></p>
    </div>
  `;
};
