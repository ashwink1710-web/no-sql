# Library Explorer System 📚

A full-stack web application for managing and exploring a library's collection of books, featuring user authentication, book borrowing/returning functionality, and admin controls.

## 🚀 Quick Start (Now Running!)

**Both servers are currently running:**
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000/api

### Demo Credentials

**Admin Account:**
- Email: `admin@example.com`
- Password: `adminpass`

**Regular User:**
- Email: `user@example.com`
- Password: `userpass`

## Project Structure
```
library-explorer-system
├── src
│   ├── app.ts
│   ├── modules
│   │   ├── user-management
│   │   │   ├── controllers
│   │   │   │   └── userController.ts
│   │   │   ├── services
│   │   │   │   └── userService.ts
│   │   │   ├── models
│   │   │   │   └── user.ts
│   │   │   └── routes
│   │   │       └── userRoutes.ts
│   │   ├── movie-database
│   │   │   ├── controllers
│   │   │   │   └── movieController.ts
│   │   │   ├── services
│   │   │   │   └── movieService.ts
│   │   │   ├── models
│   │   │   │   └── movie.ts
│   │   │   └── routes
│   │   │       └── movieRoutes.ts
│   │   ├── recommendation
│   │   │   ├── engine
│   │   │   │   └── recommender.ts
│   │   │   ├── services
│   │   │   │   └── recommendationService.ts
│   │   │   └── tests
│   │   │       └── recommendation.test.ts
│   │   └── analytics
│   │       ├── controllers
│   │       │   └── analyticsController.ts
│   │       ├── services
│   │       │   └── analyticsService.ts
│   │       └── reports
│   │           └── monthlyReport.ts
│   ├── config
│   │   └── index.ts
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
├── .vscode
│   └── settings.json
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd library-explorer-system
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage
To start the application, run:
```
npm start
```
This will initialize the server and make the application accessible at `http://localhost:3000`.

## Modules
- **User Management Module**: Handles user registration, authentication, and profile management.
- **Movie Database Module**: Manages movie entries, including adding, updating, and deleting movies.
- **Recommendation Module**: Provides personalized movie recommendations based on user preferences and viewing history.
- **Analytics and Reporting Module**: Generates reports and analytics for user engagement and movie performance.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License.