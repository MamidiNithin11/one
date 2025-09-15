# User Dashboard Application

This is a React-based user dashboard application built with Vite, Tailwind CSS, and DaisyUI. It fetches user data from a public API and displays it in a clean, responsive interface.

## Features

*   **User Listing:** View a list of all users on the dashboard.
*   **User Details:** Click on a user to see their detailed information.
*   **State Management:** Utilizes React Context API for efficient state management across components.
*   **Responsive Design:** Built with Tailwind CSS and DaisyUI for a modern and adaptive user experience.
*   **API Integration:** Fetches data from `jsonplaceholder.typicode.com/users` using Axios.

## Technologies Used

*   [React](https://reactjs.org/)
*   [Vite](https://vitejs.dev/)
*   [Tailwind CSS](https://tailwindcss.com/)
*   [DaisyUI](https://daisyui.com/)
*   [React Router DOM](https://reactrouter.com/web/guides/quick-start)
*   [Axios](https://axios-http.com/)

## Project Structure

```
dashboard-user/
├── public/
├── src/
│   ├── api/
│   │   └── userService.js     # API service for fetching user data
│   ├── components/
│   │   ├── Header.jsx         # Application header
│   │   └── UserCard.jsx       # Component to display individual user cards
│   ├── context/
│   │   └── UserContext.jsx    # React Context for global user state
│   ├── pages/
│   │   ├── DashboardPage.jsx  # Displays a list of all users
│   │   └── UserDetailsPage.jsx# Displays detailed information for a single user
│   ├── App.jsx                # Main application component
│   └── main.jsx               # Entry point of the React application
├── .eslintrc.cjs
├── index.html
├── package.json               # Project dependencies and scripts
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd dashboard-user
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

## Usage

1.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

2.  **Build for production:**
    ```bash
    npm run build
    ```

3.  **Preview the production build locally:**
    ```bash
    npm run preview
    ```

## API

The application uses `jsonplaceholder.typicode.com/users` as its data source.

*   `GET /users`: Fetches a list of all users.
*   `GET /users/:id`: Fetches details for a specific user.

## Contributing

Feel free to fork the repository, open issues, and submit pull requests.

## License

(Optional: Add your preferred license here, e.g., MIT, Apache 2.0)
