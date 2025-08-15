document.addEventListener("DOMContentLoaded", () => {
  const currentTime = document.getElementById("current-time");
  const AMPM = document.getElementById("AMPM");
  const alarmTimeHour = document.getElementById("alarmTimeHour");
  const alarmTimeMinute = document.getElementById("alarmTimeMinute");
  const alarmTimeSecond = document.getElementById("alarmTimeSecond");
  const alarmTimeAMPM = document.getElementById("alarmTimeAMPM");
  const alarmList = document.getElementById("alarmList");
  const setAlarmBtn = document.getElementById("setAlarmBtn");

  let alarms = [];

  function updateTime() {
    const now = new Date();
    const CurrentHour = now.getHours();
    const CurrentMinute = now.getMinutes();
    const CurrentSecond = now.getSeconds();
    const isAM = CurrentHour < 12;

    currentTime.textContent = `${
      CurrentHour % 12 || 12
    }:${CurrentMinute.toString().padStart(2, "0")}:${CurrentSecond
      .toString()
      .padStart(2, "0")}`;
    AMPM.textContent = isAM ? "AM" : "PM";

    alarms.forEach((alarm, index) => {
      if (now >= alarm.time) {
        let audio = new Audio("./Slava_funk.mp3");
        audio.play();
        setTimeout(() => {
          alarm.element.remove();
        }, 5000);

        alarms.splice(index, 1);
        console.log("Alarm ringing!");
      }
    });
  }

  setAlarmBtn.addEventListener("click", (event) => {
    event.preventDefault();

    let audio = new Audio("./Slava_funk.mp3");
    audio.muted = true;
    audio.play().then(() => {
      audio.pause();
      audio.muted = false;
      audio.currentTime = 0;
    });

    const alarmHour = parseInt(alarmTimeHour.value);
    const alarmMinute = parseInt(alarmTimeMinute.value);
    const alarmSecond = parseInt(alarmTimeSecond.value);
    const alarmAMPM = alarmTimeAMPM.value.toUpperCase();

    if (
      isNaN(alarmHour) ||
      isNaN(alarmMinute) ||
      isNaN(alarmSecond) ||
      (alarmAMPM !== "AM" && alarmAMPM !== "PM")
    ) {
      alert("Please enter a valid alarm time.");
      return;
    }

    const alarmTime = new Date();
    alarmTime.setHours(
      (alarmHour % 12) + (alarmAMPM === "PM" ? 12 : 0),
      alarmMinute,
      alarmSecond,
      0
    );

    if (alarmTime <= new Date()) {
      alert("Please set an alarm time in the future.");
      return;
    }

    // Check for duplicate alarms
    if (alarms.some(a => a.time.getTime() === alarmTime.getTime())) {
      alert("An alarm for this time already exists!");
      return;
    }

    const alarmItem = document.createElement("li");
    alarmItem.classList.add(
      "flex",
      "justify-between",
      "items-center",
      "text-lg",
      "font-bold",
      "text-gray-800",
      "bg-pink-200",
      "p-2",
      "m-3",
      "w-3xs",
      "rounded-xl",
      "shadow-md",
      "list-none"
    );

    const alarmText = document.createElement("span");
    alarmText.innerHTML = `Alarm set for <strong>${alarmTime.toLocaleTimeString()}</strong>`;

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add(
      "ml-4",
      "px-2",
      "py-1",
      "bg-red-500",
      "text-white",
      "rounded-lg",
      "hover:bg-red-600"
    );

    deleteBtn.addEventListener("click", () => {
      alarmItem.remove();
      alarms = alarms.filter(a => a.time.getTime() !== alarmTime.getTime());
    });

    alarmItem.appendChild(alarmText);
    alarmItem.appendChild(deleteBtn);
    alarmList.appendChild(alarmItem);

    alarms.push({ time: alarmTime, element: alarmItem });

    console.log(`Alarm set for ${alarmTime.toLocaleTimeString()}`);
    // Reset input fields
    alarmTimeHour.value = "HH";
    alarmTimeMinute.value = "MM";
    alarmTimeSecond.value = "SS";
    alarmTimeAMPM.value = "AM/PM";
  });

  setInterval(updateTime, 1000);
  updateTime();
});
