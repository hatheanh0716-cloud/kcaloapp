document.getElementById('calorie-form').addEventListener('submit', function(e) {
  e.preventDefault();

  // Get User Inputs
  const age = parseFloat(document.getElementById('age').value);
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value);
  const activity = parseFloat(document.getElementById('activity').value);
  const goal = document.getElementById('goal').value;

  // Basic Validation
  if (!age || !weight || !height) {
    alert('Vui lòng điền đầy đủ và chính xác thông tin.');
    return;
  }

  // 1. Calculate BMR using Mifflin-St Jeor Equation
  let bmr;
  if (gender === 'male') {
    bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
  } else {
    bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
  }

  // 2. Calculate TDEE (Total Daily Energy Expenditure)
  const tdee = Math.round(bmr * activity);

  // 3. Apply Goal adjustments
  let targetCalories = tdee;
  let goalText = "Duy trì cân nặng";
  let mealType = "maintain";

  if (goal === 'lose') {
    targetCalories -= 500;
    goalText = "Giảm cân";
    mealType = "lose";
  } else if (goal === 'gain') {
    targetCalories += 500;
    goalText = "Tăng cân";
    mealType = "gain";
  }

  // Ensure minimum safe calories
  if (gender === 'female' && targetCalories < 1200) targetCalories = 1200;
  if (gender === 'male' && targetCalories < 1500) targetCalories = 1500;

  // 4. Calculate Macronutrients
  // Protein: 2.2g per kg of body weight
  const protein = Math.round(weight * 2.2);
  // Fats: 25% of target calories (1g fat = 9 kcal)
  const fat = Math.round((targetCalories * 0.25) / 9);
  // Carbs: The rest of the calories (1g carb = 4 kcal)
  let carbs = Math.round((targetCalories - (protein * 4) - (fat * 9)) / 4);

  // Fallback if carbs go below 0 (for very low-calorie diets and high body weights)
  if (carbs < 0) {
    carbs = Math.round((targetCalories * 0.4) / 4); // 40% carbs
    // Adjust protein to fit
    const newProteinCals = targetCalories - (fat * 9) - (carbs * 4);
    if(newProteinCals > 0) {
        document.getElementById('protein-result').textContent = Math.round(newProteinCals / 4) + 'g';
    }
  }

  // 5. Update Output Elements
  document.getElementById('tdee-result').innerHTML = `${tdee} <small>kcal</small>`;
  document.getElementById('target-result').innerHTML = `${targetCalories} <small>kcal</small>`;

  document.getElementById('protein-result').textContent = protein + 'g';
  document.getElementById('fat-result').textContent = fat + 'g';
  document.getElementById('carbs-result').textContent = carbs + 'g';

  document.getElementById('plan-goal-text').textContent = goalText;

  // Meal Splitting calculations (25% Breakfast, 35% Lunch, 30% Dinner, 10% Snack)
  const calBf = Math.round(targetCalories * 0.25);
  const calLu = Math.round(targetCalories * 0.35);
  const calDn = Math.round(targetCalories * 0.30);
  const calSn = Math.round(targetCalories * 0.10);

  document.getElementById('meal-bf-cal').textContent = calBf + ' kcal';
  document.getElementById('meal-lu-cal').textContent = calLu + ' kcal';
  document.getElementById('meal-dn-cal').textContent = calDn + ' kcal';
  document.getElementById('meal-sn-cal').textContent = calSn + ' kcal';

  // Dynamic Suggestion Text adjustments
  const foods = {
    lose: {
      bf: "Gợi ý: Trứng luộc, yến mạch, các loại mọng (berry)",
      lu: "Gợi ý: Ức gà áp chảo, salad xà lách, sốt giấm táo",
      dn: "Gợi ý: Cá phi-lê hấp, súp lơ xanh, một ít gạo lứt",
      sn: "Gợi ý: Vài quả hạnh nhân hoặc sữa chua không đường"
    },
    maintain: {
      bf: "Gợi ý: Bánh mì đen, 2 quả trứng ốp la, sinh tố bơ",
      lu: "Gợi ý: Cơm gạo lứt, thịt bò xào xà lách, nấm",
      dn: "Gợi ý: Cá hồi áp chảo, khoai lang nướng, măng tây",
      sn: "Gợi ý: Trái cây (Táo/Chuối) và hạt óc chó"
    },
    gain: {
      bf: "Gợi ý: 2 Bánh mì sandwich phết bơ đậu phộng, sữa nguyên kem",
      lu: "Gợi ý: Cơm trắng, thịt heo quay/thịt nướng, trứng chiên",
      dn: "Gợi ý: Đùi gà rô ti, mì ý, salad trộn mayonnaise",
      sn: "Gợi ý: Sinh tố mass/chuối, các loại hạt (snack hạt)"
    }
  };

  document.getElementById('meal-bf-desc').textContent = foods[mealType].bf;
  document.getElementById('meal-lu-desc').textContent = foods[mealType].lu;
  document.getElementById('meal-dn-desc').textContent = foods[mealType].dn;
  document.getElementById('meal-sn-desc').textContent = foods[mealType].sn;

  // 6. Reveal Results with Animation
  const placeholderDiv = document.getElementById('placeholder-section');
  const resultsDiv = document.getElementById('results-section');

  placeholderDiv.style.display = 'none';
  resultsDiv.style.display = 'block';

  // Add a small delay to trigger the CSS transition
  setTimeout(() => {
    resultsDiv.style.opacity = '1';
    resultsDiv.style.transform = 'translateY(0)';
  }, 50);
});
