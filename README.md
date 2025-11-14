# Local Tech Jobs Finder

A modern web application to help you find local tech jobs (remote or in-person) within your area and surrounding towns.

## Features

- **Smart Job Search**: Search for tech jobs by keywords and location
- **Location-based Filtering**: Find jobs within a specific radius of your location
- **Remote Job Support**: Filter for remote positions or in-person jobs
- **Clean UI**: Modern, responsive interface built with React and Tailwind CSS
- **Real-time Search**: Fast job search with real-time filtering
- **Geolocation**: Use your current location to find nearby jobs
- **Multiple Job Sources**: Integrates with job APIs (Adzuna) and includes mock data for testing

## Tech Stack

### Frontend
- React 18
- Vite (fast build tool)
- Tailwind CSS (styling)
- Axios (API requests)

### Backend
- Node.js
- Express
- Adzuna Jobs API (optional)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd smalltowntech-
   ```

2. **Install dependencies for the entire project**
   ```bash
   npm run install:all
   ```

   Or install individually:
   ```bash
   # Install root dependencies
   npm install

   # Install client dependencies
   cd client && npm install

   # Install server dependencies
   cd ../server && npm install
   ```

3. **Configure environment variables (optional)**

   If you want to use the Adzuna API for real job data:

   - Copy the example environment file:
     ```bash
     cd server
     cp .env.example .env
     ```

   - Get your free API keys from [Adzuna Developer Portal](https://developer.adzuna.com/)

   - Add your credentials to `server/.env`:
     ```
     ADZUNA_APP_ID=your_app_id_here
     ADZUNA_API_KEY=your_api_key_here
     ```

   **Note**: The app works without API keys using mock data for testing!

### Running the Application

#### Development Mode

Run both the frontend and backend simultaneously:

```bash
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

#### Run Separately

**Frontend only:**
```bash
npm run dev:client
```

**Backend only:**
```bash
npm run dev:server
```

### Building for Production

Build the frontend for production:

```bash
npm run build
```

The build files will be in `client/dist/`.

## Usage

1. **Search for Jobs**
   - Enter keywords (e.g., "React Developer", "Python Engineer")
   - Enter your location (city, state, or ZIP code)
   - Or click "Use Current" to use your browser's geolocation

2. **Apply Filters**
   - Adjust the search radius (5-100 miles)
   - Toggle "Include remote jobs" to see remote positions

3. **Browse Results**
   - View job listings with company, location, and salary information
   - Click "View Job" to see the full job posting

## Project Structure

```
smalltowntech-/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── SearchBar.jsx
│   │   │   ├── Filters.jsx
│   │   │   ├── JobList.jsx
│   │   │   └── JobCard.jsx
│   │   ├── App.jsx        # Main app component
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                # Backend API
│   ├── routes/
│   │   └── jobs.js       # Job search routes
│   ├── services/
│   │   └── jobService.js # Job search logic
│   ├── utils/
│   │   └── location.js   # Location utilities
│   ├── index.js          # Server entry point
│   ├── package.json
│   └── .env.example      # Environment variables template
│
├── package.json          # Root package.json
└── README.md
```

## API Endpoints

### GET `/api/jobs`

Search for jobs based on filters.

**Query Parameters:**
- `location` (string): City, state, or ZIP code
- `keywords` (string): Job search keywords
- `radius` (number): Search radius in miles (default: 25)
- `remote` (boolean): Include remote jobs (default: false)

**Example:**
```
GET /api/jobs?location=Boston,MA&keywords=React&radius=25&remote=true
```

**Response:**
```json
{
  "jobs": [...],
  "count": 8,
  "filters": {
    "location": "Boston, MA",
    "radius": 25,
    "remote": true,
    "keywords": "React"
  }
}
```

## Customization

### Adding More Job Sources

To add additional job APIs, edit `server/services/jobService.js` and add new search functions similar to `searchAdzuna()`.

### Styling

The app uses Tailwind CSS. Customize the design by:
- Editing `client/tailwind.config.js` for theme customization
- Modifying component styles in the JSX files

## Troubleshooting

**Issue**: "No jobs found"
- **Solution**: Make sure you've entered a valid location and keywords. The app will use mock data if no API keys are configured.

**Issue**: API errors
- **Solution**: Check your `.env` file for correct API credentials. The app will fall back to mock data if the API fails.

**Issue**: Port already in use
- **Solution**: Change the port in `server/.env` (for backend) or `client/vite.config.js` (for frontend).

## Future Enhancements

- [ ] Save favorite jobs
- [ ] Email job alerts
- [ ] More job API integrations (Indeed, LinkedIn, etc.)
- [ ] Advanced filters (salary range, experience level, etc.)
- [ ] Job application tracking
- [ ] User authentication and profiles

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Happy job hunting!**
