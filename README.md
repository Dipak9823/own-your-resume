# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## OAuth setup

Set `REACT_APP_AUTH_API_URL` to the base URL of an authentication server. The provider buttons redirect to `GET /oauth/{provider}/start?flow=login|register`, where provider is `google`, `linkedin`, or `facebook`. The server must handle provider app credentials, callbacks, authorization-code exchange, and returning an authenticated session. Keep provider secrets on the server, never in this React app.

## Resume API setup

The editor uses the Express API for account sessions, templates, resume storage,
and export history. Start the backend and apply its database migrations/seeds,
then copy `.env.example` to `.env` in this frontend directory and set
`REACT_APP_API_URL` to the backend API base (for example
`http://localhost:4000/api/v1`). Restart the React development server after
changing this value.

Register or sign in before creating a resume. The API access token is kept in
memory and refreshed through the backend's HttpOnly refresh-token cookie. The
editor loads the selected resume from the database and saves changes
automatically; the dashboard lists saved resumes and supports duplicate/delete.
PDF downloads remain client-generated, while successful downloads are recorded
in the account's export history.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
