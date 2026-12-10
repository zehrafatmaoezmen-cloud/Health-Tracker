let visitForm = document.getElementById("visitForm");
let medicineForm = document.getElementById("medicineForm");
let dateInput = document.getElementById("date");
let dateDisplay = document.getElementById("dateDisplay");
let datePickerButton = document.getElementById("datePickerButton");
let calendarPopup = document.getElementById("calendarPopup");
let calendarMonth = document.getElementById("calendarMonth");
let calendarDays = document.getElementById("calendarDays");
let previousMonthButton = document.getElementById("previousMonth");
let nextMonthButton = document.getElementById("nextMonth");
let dateError = document.getElementById("dateError");
let maximumDate = "2099-12-31";
let currentCalendarMonth = new Date();


/*DATE CALENDAR
Note: This section has A LOT of things which I never had seen until now. 
So I will come to this later, when there is time left.*/
currentCalendarMonth = new Date(
    currentCalendarMonth.getFullYear(),
    currentCalendarMonth.getMonth(),
    1
);
dateInput.min = getTodayDate();
dateInput.max = maximumDate;

function formatDateForInput(date) {
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();

    if (month < 10) {
        month = "0" + month;
    }

    if (day < 10) {
        day = "0" + day;
    }

    return `${year}-${month}-${day}`;
}

function getTodayDate() {
    return formatDateForInput(new Date());
}

function formatDateForDisplay(dateValue) {
    let dateParts = dateValue.split("-");
    return `${dateParts[2]}.${dateParts[1]}.${dateParts[0]}`;
}

function showCalendar() {
    if (dateInput.value) {
        let selectedDateParts = dateInput.value.split("-");
        currentCalendarMonth = new Date(
            Number(selectedDateParts[0]),
            Number(selectedDateParts[1]) - 1,
            1
        );
    } else {
        let today = new Date();
        currentCalendarMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    }

    calendarPopup.hidden = false;
    datePickerButton.setAttribute("aria-expanded", "true");
    renderCalendar();

    let selectedDay = calendarDays.querySelector(".calendar-day.selected");
    if (selectedDay && !selectedDay.disabled) {
        selectedDay.focus();
    }
}

function hideCalendar() {
    calendarPopup.hidden = true;
    datePickerButton.setAttribute("aria-expanded", "false");
}

function renderCalendar() {
    let monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    let year = currentCalendarMonth.getFullYear();
    let month = currentCalendarMonth.getMonth();
    let firstWeekday = new Date(year, month, 1).getDay();
    let firstDayPosition = (firstWeekday + 6) % 7;
    let numberOfDays = new Date(year, month + 1, 0).getDate();
    let todayDate = getTodayDate();
    dateInput.min = todayDate;
    let dayNumber = 1;

    calendarMonth.textContent = `${monthNames[month]} ${year}`;
    calendarDays.textContent = "";

    for (let week = 0; week < 6; week++) {
        let row = document.createElement("tr");

        for (let weekday = 0; weekday < 7; weekday++) {
            let cell = document.createElement("td");
            let dateNumber = week * 7 + weekday - firstDayPosition + 1;

            if (dateNumber > 0 && dateNumber <= numberOfDays) {
                dayNumber = dateNumber;

                let dateValue = formatDateForInput(new Date(year, month, dayNumber));
                let dayButton = document.createElement("button");
                dayButton.type = "button";
                dayButton.className = "calendar-day";
                dayButton.textContent = dayNumber;
                dayButton.setAttribute(
                    "aria-label",
                    `${dayNumber} ${monthNames[month]} ${year}`
                );
                dayButton.disabled = dateValue < todayDate || dateValue > maximumDate;

                if (dateValue === dateInput.value) {
                    dayButton.classList.add("selected");
                    dayButton.setAttribute("aria-pressed", "true");
                }

                if (dateValue === todayDate) {
                    dayButton.classList.add("today");
                }

                dayButton.addEventListener("click", function () {
                    if (dateValue < getTodayDate() || dateValue > maximumDate) {
                        renderCalendar();
                        return;
                    }

                    dateInput.value = dateValue;
                    dateDisplay.value = formatDateForDisplay(dateValue);
                    dateError.hidden = true;
                    hideCalendar();
                    datePickerButton.focus();
                });

                cell.appendChild(dayButton);
            }

            row.appendChild(cell);
        }

        calendarDays.appendChild(row);
    }

    let today = new Date();
    let firstDayOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    previousMonthButton.disabled = currentCalendarMonth <= firstDayOfCurrentMonth;
    nextMonthButton.disabled = year === 2099 && month === 11;
}

datePickerButton.addEventListener("click", function () {
    if (calendarPopup.hidden) {
        showCalendar();
    } else {
        hideCalendar();
    }
});

dateDisplay.addEventListener("click", showCalendar);

dateDisplay.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showCalendar();
    }
});

previousMonthButton.addEventListener("click", function () {
    currentCalendarMonth.setMonth(currentCalendarMonth.getMonth() - 1);
    renderCalendar();
});

nextMonthButton.addEventListener("click", function () {
    currentCalendarMonth.setMonth(currentCalendarMonth.getMonth() + 1);
    renderCalendar();
});

calendarPopup.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        hideCalendar();
        datePickerButton.focus();
    }
});



/*VISIT FORM HANDLING
Note: Like our teacher David once said, "You will use a lot of copy and paste" (or something like that).
The Visit Form Handling and Medicine Form Handling are basically fraternal twins. */

function handleVisitFormSubmit(event) {
    event.preventDefault();

    let todayDate = getTodayDate();
    if (!dateInput.value || dateInput.value < todayDate || dateInput.value > maximumDate) {
        dateError.hidden = false;
        datePickerButton.focus();
        showCalendar();
        return;
    }

    let familyMember = document.getElementById("familyMember");
    let doctorOrClinic = document.getElementById("doctorOrClinic");
    let doctorVisitReason = document.getElementById("doctorVisitReason");
    let optionalRemarks = document.getElementById("optionalRemarks");
    let visitList = document.getElementById("visitList");
    let visitEmpty = document.getElementById("visitEmpty");

    let visitDetails = `Date: ${dateDisplay.value} | Family member: ${familyMember.value} | Doctor or clinic: ${doctorOrClinic.value}`;

    if (doctorVisitReason.value) {
        visitDetails += ` | Reason: ${doctorVisitReason.value}`;
    }

    if (optionalRemarks.value) {
        visitDetails += ` | Notes: ${optionalRemarks.value}`;
    }

    let visitItem = document.createElement("li");
    visitItem.className = "entry-item";

    let visitText = document.createElement("span");
    visitText.textContent = visitDetails;
    visitItem.appendChild(visitText);

    let deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete visit");
    visitItem.appendChild(deleteButton);

    visitList.appendChild(visitItem);
    visitEmpty.hidden = true;

    deleteButton.addEventListener("click", function () {
        visitList.removeChild(visitItem);

        if (visitList.children.length === 0) {
            visitEmpty.hidden = false;
        }
    });
}

function handleMedicineFormSubmit(event) {
    event.preventDefault();

    let medicine = document.getElementById("medicine");
    let medicineTime = document.getElementById("medicineTime");
    let medicineUsage = document.getElementById("medicineUsage");
    let medicineList = document.getElementById("medicineList");
    let medicineEmpty = document.getElementById("medicineEmpty");
    let medicineDetails = [];

    if (medicine.value) {
        medicineDetails.push(`Medicine: ${medicine.value}`);
    }

    if (medicineTime.value) {
        medicineDetails.push(`When to take it: ${medicineTime.value}`);
    }

    if (medicineUsage.value) {
        medicineDetails.push(`Usage details: ${medicineUsage.value}`);
    }

    if (medicineDetails.length === 0) {
        return;
    }

    let medicineItem = document.createElement("li");
    medicineItem.className = "entry-item";

    let medicineText = document.createElement("span");
    medicineText.textContent = medicineDetails.join(" | ");
    medicineItem.appendChild(medicineText);

    let deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete medicine note");
    medicineItem.appendChild(deleteButton);

    medicineList.appendChild(medicineItem);
    medicineEmpty.hidden = true;

    deleteButton.addEventListener("click", function () {
        medicineList.removeChild(medicineItem);

        if (medicineList.children.length === 0) {
            medicineEmpty.hidden = false;
        }
    });
}

visitForm.addEventListener("submit", handleVisitFormSubmit);
medicineForm.addEventListener("submit", handleMedicineFormSubmit);
