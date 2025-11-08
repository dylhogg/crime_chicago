# Chicago Crime Heatmap

Interactive heatmap showing Chicago crime data over a 12-month period.

## Tech Stack
- Backend: Node.js, Express, PostgreSQL
- Frontend: Leaflet.js, HTML/CSS/JavaScript

## Setup
1. Install dependencies: `npm install`
2. Set up PostgreSQL database with Chicago crime data
3. Create `.env` file with your database credentials:
```
   DB_USER=your_username
   DB_HOST=localhost
   DB_DATABASE=chicago_crime
   DB_PASSWORD=your_password
   DB_PORT=5432
```
4. Start server: `node server.js`
5. Open `index.html` in browser