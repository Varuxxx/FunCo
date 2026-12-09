
function showLife() {

    // 1. Get date of birth
    const dobInput = document.getElementById("dob").value;

    if (!dobInput) {
        alert("Please enter your date of birth!");
        return;
    }

    const [year, month, day] = dobInput.split("-").map(Number);

    const dob = new Date(year, month - 1, day);
    const today = new Date();

    // 2. Validate date
    if (
        dob.getFullYear() !== year ||
        dob.getMonth() !== month - 1 ||
        dob.getDate() !== day ||
        dob > today
    ) {
        alert("Please enter a valid date of birth!");
        return;
    }

    // Remove time from today's date
    today.setHours(0, 0, 0, 0);

    const millisecondsPerDay = 1000 * 60 * 60 * 24;

    // 3. Calculate 100th birthday
    const hundredthBirthday = new Date(dob);
    hundredthBirthday.setFullYear(year + 100);

    // 4. Calculate days lived
    const daysLived = Math.floor(
        (today - dob) / millisecondsPerDay
    );

    // 5. Calculate total days in 100 years
    const totalDays = Math.round(
        (hundredthBirthday - dob) / millisecondsPerDay
    );

    const daysRemaining = Math.max(
        0,
        totalDays - daysLived
    );

    // 6. Calculate age
    let age = today.getFullYear() - dob.getFullYear();

    const birthdayThisYear = new Date(
        today.getFullYear(),
        dob.getMonth(),
        dob.getDate()
    );

    if (today < birthdayThisYear) {
        age--;
    }

    // 7. Display life information
    document.getElementById("result").innerHTML = `
        <h2>Your Life So Far 🌱</h2>
        <p>You are ${age} years old.</p>
        <p>You have lived ${daysLived.toLocaleString()} days!</p>
        <p>${daysRemaining.toLocaleString()} days until your 100th birthday.</p>
        <p>You have completed ${((daysLived / totalDays) * 100).toFixed(2)}% of your 100-year calendar.</p>
    `;

    // 8. Generate 100-year calendar
    const calendar = document.getElementById("life-calendar");

    calendar.innerHTML = "";

    const fragment = document.createDocumentFragment();

    for (let yearIndex = 0; yearIndex < 100; yearIndex++) {

        // Create one row for each year
        const row = document.createElement("div");
        row.classList.add("year-row");

        // Container for daily boxes
        const daysContainer = document.createElement("div");
        daysContainer.classList.add("days-container");

        // Calculate start and end of each year
        const yearStart = new Date(dob);
        yearStart.setFullYear(year + yearIndex);

        const nextYear = new Date(dob);
        nextYear.setFullYear(year + yearIndex + 1);

        const daysInYear = Math.round(
            (nextYear - yearStart) / millisecondsPerDay
        );

        // Generate individual day boxes
        for (let dayIndex = 0; dayIndex < daysInYear; dayIndex++) {

            const box = document.createElement("div");
            box.classList.add("day-box");

            const absoluteDay = Math.round(
                (yearStart - dob) / millisecondsPerDay
            ) + dayIndex;

            if (absoluteDay < daysLived) {
                box.classList.add("lived");
            } else {
                box.classList.add("future");
            }

            // Show date when hovering over a box
            const boxDate = new Date(yearStart);
            boxDate.setDate(boxDate.getDate() + dayIndex);

            box.title = boxDate.toDateString();

            daysContainer.appendChild(box);
        }

        row.appendChild(daysContainer);

        fragment.appendChild(row);
    }

    calendar.appendChild(fragment);
}
