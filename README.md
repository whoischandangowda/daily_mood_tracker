# 🗓️ Daily Mood Tracker

A simple web-based project that allows you to track your daily mood using emojis. The calendar automatically adjusts to the current month, and you can select a mood emoji for each day. A reset button lets you clear your mood selections and start fresh anytime.

## 🌟 Features

- 📅 **Dynamic Calendar**: Automatically displays days based on the current month and year.
- 😀 **Mood Selection**: Click a day and choose an emoji that best represents your mood.
- 💾 **Local Storage**: Your selected moods are saved locally in the browser, so they remain after refreshing or reopening the page.
- 🔁 **Reset Button**: Easily reset all moods and start tracking again.

## 🚀 How It Works

1. The calendar is rendered dynamically using JavaScript, based on the current month and year.
2. Click on any date to bring up the mood picker.
3. Select one of the mood emojis to assign it to the chosen day.
4. The selected mood is saved in `localStorage` and persists across sessions.
5. Use the **Refresh Moods** button to clear all emoji selections and reset the calendar.

## 📂 Project Structure

```plaintext
daily-mood-tracker/
├── index.html       # HTML structure
├── style.css        # Styling for calendar and mood picker
└── script.js        # Logic for calendar rendering, mood selection, and localStorage
```

## ✅ Technologies Used

- HTML
- CSS
- JavaScript (with localStorage)

## 📌 Future Improvements

- Add custom mood options.
- Generate mood statistics or visual summaries.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
