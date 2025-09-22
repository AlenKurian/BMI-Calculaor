 const weightEl = document.getElementById('weight');
  const heightEl = document.getElementById('height');
  const weightUnitEl = document.getElementById('unit'); 
  const heightUnitEl = document.getElementById('unit1');  
  const ageEl = document.getElementById('age');
  const calculateBtn = document.querySelector('.btn-primary'); 
  const resetBtn = document.getElementById('clear');
  const bmiValueEl = document.getElementById('bmiValue');
  const bmiCategoryEl = document.getElementById('bmiCategory');
  const bmiNeedle = document.getElementById('bmiNeedle');

  // Reset button functionality
  resetBtn.addEventListener("click", function () {
    ageEl.value = "";
    weightEl.value = "";
    heightEl.value = "";
    bmiValueEl.textContent = "--.--";
    bmiCategoryEl.textContent = "Not Calculated";
    bmiNeedle.style.left = "50%"; // reset needle to center
  });

  function formatNumber(num) {
    return Math.round(num * 10) / 10;
  }

  function categorize(bmi, gender, age) {
    let category = "Not Calculated";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 25) category = "Normal";
    else if (bmi < 30) category = "Overweight";
    else category = "Obese";

    if (age < 18) {
      category += " (Note: BMI for children/teens differs)";
    }
    if (gender === "female" && age > 40) {
      category += " (Pay attention to bone health)";
    }
    if (gender === "male" && age > 40) {
      category += " (Monitor cardiovascular health)";
    }
    return category;
  }

  function moveNeedle(bmi) {
    // scale: 15 → 0%, 40 → 100%
    const minBMI = 15, maxBMI = 40;
    let percent = ((bmi - minBMI) / (maxBMI - minBMI)) * 100;
    if (percent < 0) percent = 0;
    if (percent > 100) percent = 100;
    bmiNeedle.style.left = `${percent}%`;
  }

  calculateBtn.addEventListener('click', () => {
    let weight = parseFloat(weightEl.value);
    let height = parseFloat(heightEl.value);
    const gender = document.querySelector('input[name="gender"]:checked').id;
    const age = parseInt(ageEl.value);

    if (!weight || !height) {
      alert("Please enter valid weight and height.");
      return;
    }

    // Convert weight units
    if (weightUnitEl.value === "lb") {
      weight = weight * 0.453592; // lb → kg
    }

    // Convert height units
    if (heightUnitEl.value === "cm") {
      height = height / 100; // cm → m
    }

    const bmi = weight / (height * height);

    if (!isFinite(bmi) || bmi <= 0) {
      alert("Could not calculate BMI.");
      return;
    }

    const b = formatNumber(bmi);
    const category = categorize(bmi, gender, age);

    // update result
    bmiValueEl.textContent = b;
    bmiCategoryEl.textContent = category;

    // move needle
    moveNeedle(bmi);
  });