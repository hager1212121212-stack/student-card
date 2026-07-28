 function checkGrade() {
      const gradeInput = document.getElementById("gradeInput");
      const resultOutput = document.getElementById("result");
      const grade = Number(gradeInput.value);
      let message = "";

      if (grade < 0 || grade > 100) {
        message = "Invalid Grade";
      } else if (grade >= 90 && grade <= 100) {
        message = "Excellent ";
      } else if (grade >= 75 && grade <= 89) {
        message = "Very Good ";
      } else if (grade >= 50 && grade <= 74) {
        message = "Pass ";
      } else {
        message = "Fail ";
      }

      resultOutput.textContent = message;
    }