# StudentHub – AI Student Assistant

A simple Windows desktop application made with HTML, CSS, JavaScript, and Electron. It does not require SQL or a separate database. Tasks, schedules, grades, and notes are saved in the app's local browser storage.

## Included modules

1. Dashboard
2. Task Manager – add, edit, delete, and complete tasks
3. Class Schedule – add, edit, and delete classes
4. Grade Calculator – average of recorded percentage scores
5. Notes – create, edit, delete, and search notes
6. AI Study Assistant – built-in demo mode plus optional live OpenAI API connection
7. Sponsored section – sample advertisement placements

## Requirements

- Windows 10 or Windows 11
- Node.js LTS (includes npm)
- Internet connection for the first installation and optional live AI

## Run the application

1. Extract the `StudentHub` folder.
2. Open the folder in File Explorer.
3. Click the address bar, type `cmd`, and press Enter.
4. Run:

   ```bash
   npm install
   ```

5. After installation, run:

   ```bash
   npm start
   ```

The StudentHub desktop window should open.

## Optional live AI setup

The AI Study Assistant works in demo mode without an API key. To enable live AI responses, you need your own OpenAI API key and an internet connection.

In Command Prompt, set the key for the current terminal session:

```bat
set OPENAI_API_KEY=YOUR_API_KEY_HERE
npm start
```

Replace `YOUR_API_KEY_HERE` with your own key. Do not paste your key into `script.js`, `index.html`, or any file shared with classmates. Keep the key private. API usage may incur charges according to your account and model pricing.

If no key is configured, the app displays built-in demo responses.

## Data and privacy

- No SQL database is used.
- Data is stored locally using the app's LocalStorage.
- Clearing application data can remove saved tasks, schedules, grades, and notes. Do not clear app data if you need to keep your records.
- This starter project does not include cloud sync or user accounts.

## Advertisements

The Sponsored page contains clearly labeled sample/demo advertisements. They are not real paid sponsorships. Replace them only with authorized advertiser content and links if the project is used commercially.

## Project structure

```text
StudentHub/
├── index.html
├── style.css
├── script.js
├── main.js
├── preload.js
├── package.json
└── README.md
```
