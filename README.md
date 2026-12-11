HostelHub – Hostel Management System (B.Tech prototype)
A front-end prototype for college hostel administration: student and warden portals for rooms, fees, attendance and complaints. Plain HTML, CSS and JavaScript. Data is stored in the browser (localStorage), so there is no backend.
Demo logins
Role
Username
Password
Student
student1
student123
Warden
warden
warden123
Run locally
Open index.html in a browser, or run python3 -m http.server and visit http://localhost:8000.
Deploy on GitHub Pages
Create a new repository on GitHub (for example hostelhub).
Push these files to the main branch.
Go to Settings → Pages, set Source to Deploy from a branch, choose main and / (root), then Save.
Your site goes live at https://<your-username>.github.io/hostelhub/ in about a minute.
Structure
index.html     login page
student.html   student portal
warden.html    warden portal
css/style.css  shared styles
js/app.js      data layer, login and helpers
Note
This is a prototype. Passwords are stored in plain text in the browser, so do not enter real credentials or student data.
