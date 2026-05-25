document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("age-form");
    const dayInput = document.getElementById("day");
    const monthInput = document.getElementById("month");
    const yearInput = document.getElementById("year");
    
    const errorMsg = document.getElementById("error-message");
    const resultSection = document.getElementById("result");
    
    const resYears = document.getElementById("res-years");
    const resMonths = document.getElementById("res-months");
    const resDays = document.getElementById("res-days");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        let d = parseInt(dayInput.value);
        let m = parseInt(monthInput.value);
        let y = parseInt(yearInput.value);
        
        if (!validateInput(d, m, y)) return;

        calculateAge(d, m, y);
    });
    
    function validateInput(day, month, year) {
        errorMsg.textContent = "";
        
        if (!day || !month || !year) {
            showError("All fields are required.");
            return false;
        }

        const date = new Date(year, month - 1, day);
        // JS Date object auto-corrects overflow (e.g. Feb 31 -> Mar 3). 
        // We check if the parsed date matches what was inputted.
        if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
            showError("Please enter a valid date.");
            return false;
        }
        
        const today = new Date();
        if (date > today) {
            showError("Date of birth cannot be in the future.");
            return false;
        }

        return true;
    }

    function showError(msg) {
        errorMsg.textContent = msg;
        resultSection.style.display = 'none';
        
        // Reset values
        resYears.textContent = "--";
        resMonths.textContent = "--";
        resDays.textContent = "--";
    }

    function calculateAge(birthDay, birthMonth, birthYear) {
        let today = new Date();
        
        let currentDay = today.getDate();
        let currentMonth = today.getMonth() + 1;
        let currentYear = today.getFullYear();
        
        let years = currentYear - birthYear;
        let months = currentMonth - birthMonth;
        let days = currentDay - birthDay;
        
        // Adjust for negative days
        if (days < 0) {
            months--;
            
            // Get the total days in the previous month to calculate remaining days
            let previousMonth = currentMonth === 1 ? 12 : currentMonth - 1;
            let previousMonthYear = currentMonth === 1 ? currentYear - 1 : currentYear;
            
            let daysInPrevMonth = new Date(previousMonthYear, previousMonth, 0).getDate();
            days += daysInPrevMonth;
        }
        
        // Adjust for negative months
        if (months < 0) {
            years--;
            months += 12;
        }

        errorMsg.textContent = "";
        
        // Ensure result section is visible
        resultSection.style.display = 'flex';
        
        // Small delay to allow CSS reflow if we want to reset animations, but flex alone works
        
        // Animate the output values
        animateValue(resYears, 0, years, 1000);
        animateValue(resMonths, 0, months, 1000);
        animateValue(resDays, 0, days, 1000);
    }

    // Number counting animation
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Ease out quad function
            const easing = progress * (2 - progress);
            obj.innerHTML = Math.floor(easing * (end - start) + start);
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end; // Ensure exact final value
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // Auto-limit input sizes
    const inputs = [dayInput, monthInput, yearInput];
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if(input.id === 'year' && input.value.length > 4) input.value = input.value.slice(0, 4);
            if((input.id === 'day' || input.id === 'month') && input.value.length > 2) input.value = input.value.slice(0, 2);
        });
    });
});
