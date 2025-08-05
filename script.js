const calendar = document.getElementById('calendar');
const moodPicker = document.getElementById('mood-picker');
const moodOptions = document.querySelectorAll('.mood');
const refreshBtn = document.getElementById('refresh-moods');
let selectedDay = null;

function renderCalendar() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDay = new Date(year, month, 1).getDay();

  calendar.innerHTML = '';

  for (let i = 0; i < startDay; i++) {
    const empty = document.createElement('div');
    calendar.appendChild(empty);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dayDiv = document.createElement('div');
    dayDiv.classList.add('day');
    dayDiv.textContent = day;

    const storedMood = localStorage.getItem(`mood-${year}-${month + 1}-${day}`);
    if (storedMood) {
      dayDiv.textContent = `${day} ${storedMood}`;
    }

    dayDiv.addEventListener('click', () => {
      selectedDay = { year, month: month + 1, day, element: dayDiv };
      moodPicker.classList.remove('hidden');
    });

    calendar.appendChild(dayDiv);
  }
}

moodOptions.forEach(mood => {
  mood.addEventListener('click', () => {
    if (selectedDay) {
      const key = `mood-${selectedDay.year}-${selectedDay.month}-${selectedDay.day}`;
      localStorage.setItem(key, mood.textContent);
      selectedDay.element.textContent = `${selectedDay.day} ${mood.textContent}`;
      moodPicker.classList.add('hidden');
      selectedDay = null;
    }
  });
});

refreshBtn.addEventListener('click', () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    localStorage.removeItem(`mood-${year}-${month + 1}-${day}`);
  }
  renderCalendar();
});
renderCalendar();
