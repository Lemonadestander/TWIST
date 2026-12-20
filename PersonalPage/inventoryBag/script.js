let allItems = [
  { name: "תפוח אדמה", icon: "🥔", desc: "מיועד לצלייה בתוך גחלי המדורה.", target: "campfire" },
  { name: "צלחת", icon: "🍽️", desc: "מונחת על שולחן הפיקניק להגשה.", target: "table" },
  { name: "מזלג", icon: "🍴", desc: "מונח על שולחן הפיקניק לאכילה.", target: "table" },
  { name: "סטייק", icon: "🥩", desc: "מיועד לצלייה על הברבקיו / המדורה.", target: "campfire" },
  { name: "מרשמלו", icon: "🍢", desc: "מיועד לצלייה מתוקה מעל המדורה.", target: "campfire" },
  { name: "שתייה", icon: "🥤", desc: "מונחת על שולחן הפיקניק.", target: "table" },
  { name: "כוס", icon: "🥛", desc: "מונחת על שולחן הפיקניק ליד השתייה.", target: "table" }
];

// מערך החפצים שנמצאים כרגע בתוך התרמיל
let backpackItems = [...allItems];

// משתנה שסופר כמה חפצים נמצאים בחוץ (במדורה ובשולחן)
let collectedCount = 0;

// פונקציה שמוציאה חפץ אקראי מהתרמיל אל המדורה או השולחן
function pullItemFromBackpack() {
  if (backpackItems.length === 0) {
    document.getElementById("status-message").innerHTML = "התרמיל ריק! לחצו על חפץ בחוץ כדי להחזיר אותו לתרמיל.";
    return;
  }

  let randomIndex = Math.floor(Math.random() * backpackItems.length);
  let chosenItem = backpackItems.splice(randomIndex, 1)[0];

  collectedCount = collectedCount + 1;

  addItemToZone(chosenItem);
  updateStatus(chosenItem, "out");
}

// פונקציה שמוסיפה כרטיסיית חפץ לחוץ (עם אפשרות ללחוץ עליה כדי להחזיר לתרמיל)
function addItemToZone(item) {
  let cardHTML = `
    <div class="item-card" id="card-${item.name}" onclick="returnItemToBackpack('${item.name}')" style="cursor: pointer;" title="לחצו להחזרה לתרמיל">
      <div class="item-icon">${item.icon}</div>
      <div class="item-text">
        <strong>${item.name}</strong>
        <span>${item.desc} <em>(לחצו להחזרה)</em></span>
      </div>
    </div>
  `;

  if (item.target === "campfire") {
    document.getElementById("campfire-items").innerHTML += cardHTML;
  } else {
    document.getElementById("table-items").innerHTML += cardHTML;
  }
}

// פונקציה שמחזירה חפץ בודד מהמדורה/השולחן בחזרה לתוך התרמיל
function returnItemToBackpack(itemName) {
  let itemToReturn = allItems.find(item => item.name === itemName);
  backpackItems.push(itemToReturn);
  collectedCount = collectedCount - 1;

  let cardElement = document.getElementById("card-" + itemName);
  if (cardElement) {
    cardElement.remove();
  }

  document.getElementById("backpack-box").style.opacity = "1";
  document.getElementById("backpack-box").style.cursor = "pointer";
  document.querySelector(".backpack-title").innerHTML = "הוצא חפץ מהתרמיל";

  updateStatus(itemToReturn, "in");
}

// פונקציה שמחזירה את כל החפצים בבת אחת לתרמיל
function resetBackpack() {
  backpackItems = [...allItems];
  collectedCount = 0;

  document.getElementById("campfire-items").innerHTML = "";
  document.getElementById("table-items").innerHTML = "";

  document.getElementById("collected-count").innerHTML = "0";
  document.getElementById("remaining-count").innerHTML = "7";
  document.getElementById("status-message").innerHTML = "כל החפצים הוחזרו לתרמיל! מוכנים מחדש.";

  document.getElementById("backpack-box").style.opacity = "1";
  document.getElementById("backpack-box").style.cursor = "pointer";
  document.querySelector(".backpack-title").innerHTML = "הוצא חפץ מהתרמיל";
}

// פונקציה שמעדכנת את המונים ואת שורת המצב
function updateStatus(item, direction) {
  document.getElementById("collected-count").innerHTML = collectedCount;
  document.getElementById("remaining-count").innerHTML = backpackItems.length;

  if (direction === "out") {
    let destinationText = (item.target === "campfire") ? "אל אזור המדורה 🔥" : "אל שולחן הפיקניק 🧺";
    document.getElementById("status-message").innerHTML = "הוצאת מהתרמיל: <strong>" + item.name + "</strong> — הועבר " + destinationText;
  } else {
    document.getElementById("status-message").innerHTML = "החזרת לתרמיל: <strong>" + item.name + "</strong> 🎒";
  }

  if (backpackItems.length === 0) {
    document.getElementById("backpack-box").style.opacity = "0.6";
    document.getElementById("backpack-box").style.cursor = "default";
    document.querySelector(".backpack-title").innerHTML = "התרמיל ריק!";
  }
}