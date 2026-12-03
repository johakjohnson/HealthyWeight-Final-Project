const heightUnit = document.getElementById("heightUnit");

const metricHeight = document.getElementById("metricHeight");

const imperialHeight = document.getElementById("imperialHeight");


function updateHeightFields() {

    if (heightUnit.value === "cm") {

        metricHeight.hidden = false;
        imperialHeight.hidden = true;

    } else {

        metricHeight.hidden = true;
        imperialHeight.hidden = false;

    }

}


heightUnit.addEventListener("change", updateHeightFields);

updateHeightFields();

const calculateButton = document.getElementById("calculateBMI");

const bmiResult = document.getElementById("bmiResult");
calculateButton.addEventListener("click", function() {
    let weight = parseFloat(
    document.getElementById("weight").value
);

let weightUnit = document.getElementById("weightUnit").value;
if (weightUnit === "lb") {
    weight = weight * 0.45359237;
}
let selectedHeightUnit =
    document.getElementById("heightUnit").value;

let heightMeters;
if (selectedHeightUnit === "cm") {

    let heightCm = parseFloat(
        document.getElementById("height").value
    );

    heightMeters = heightCm / 100;

} else {

    let feet = parseFloat(
        document.getElementById("feet").value
    );

    let inches = parseFloat(
        document.getElementById("inches").value
    );
    if (
    !Number.isInteger(feet) ||
    !Number.isInteger(inches) ||
    feet < 0 ||
    inches < 0 ||
    inches >= 12
) {

    bmiResult.textContent =
        "Enter valid feet and inches. " +
        "Inches must be between 0 and 11.";

    return;

}

    heightMeters = (feet * 12 + inches) * 0.0254;

}
if (
    !Number.isFinite(weight) ||
    !Number.isFinite(heightMeters) ||
    weight <= 0 ||
    heightMeters <= 0
) {
    bmiResult.textContent =
        "Please enter valid positive weight and height values.";
    return;
}
let bmi = weight / (heightMeters * heightMeters);
let roundedBMI = bmi.toFixed(1);
let category;

if (bmi < 18.5) {

    category = "Underweight";

} else if (bmi < 25) {

    category = "Healthy weight";

} else if (bmi < 30) {

    category = "Overweight";

} else {

    category = "Obesity";

}
bmiResult.textContent =
    "BMI: " + roundedBMI +
    " | Category: " + category +
    ". BMI is a screening tool, not a medical diagnosis.";

});

const healthTopic = document.getElementById("healthTopic");

const selectionStatus = document.getElementById("selectionStatus");

const showTips = document.getElementById("showTips");

const result = document.getElementById("result");

healthTopic.addEventListener("change", function() {

    let topic = healthTopic.value;

    if (topic === "") {

        selectionStatus.textContent =
            "Please choose a health topic.";

    } else {

        let topicName =
            healthTopic.options[healthTopic.selectedIndex].text;

        selectionStatus.textContent =
            "Selected topic: " + topicName;

    }

    result.textContent =
        "Your health education information will appear here.";

});

showTips.addEventListener("click", function() {

    let topic = healthTopic.value;
    if (topic === "") {

    result.textContent =
        "Please select a health topic before viewing the tips.";

    return;

}

let title;
let message;
let tips;

if (topic === "bmi") {

    title = "Understanding BMI";

    message = "BMI compares weight with height. " +
              "It is a screening tool, not a diagnosis.";

    tips = [
        "BMI does not directly measure body fat.",
        "Muscle mass can affect BMI interpretation.",
        "Overall health involves more than BMI."
    ];

} else if (topic === "weightloss") {

    title = "Healthy Weight Loss";

    message = "Healthy weight management focuses " +
              "on gradual and sustainable habits.";

    tips = [
        "Set realistic and achievable goals.",
        "Choose balanced meals and healthy routines.",
        "Avoid extreme diets and rapid weight changes."
    ];

} else if (topic === "nutrition") {

    title = "Nutrition and Weight Management";

    message = "Balanced nutrition helps your body " +
              "receive energy and essential nutrients.";

    tips = [
        "Eat a variety of fruits and vegetables.",
        "Include whole grains and protein foods.",
        "Drink water and limit added sugars."
    ];

} else {

    title = "Physical Activity";

    message = "Regular physical activity supports " +
              "heart health, strength, and overall wellness.";

    tips = [
        "Choose activities you enjoy, such as walking.",
        "Increase physical activity gradually.",
        "Include muscle-strengthening activities."
    ];

}
result.replaceChildren();

let heading = document.createElement("h3");

heading.textContent = title;

result.appendChild(heading);
let paragraph = document.createElement("p");

paragraph.textContent = message;

result.appendChild(paragraph);
let list = document.createElement("ul");

tips.forEach(function(tip) {

    let item = document.createElement("li");

    item.textContent = tip;

    list.appendChild(item);

});

result.appendChild(list);

});