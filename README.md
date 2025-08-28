# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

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

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

💡 Frontend Usage Notes

Provide one-tap SOS button on the main screen (use the Geolocation API).

On SOS send, call backend POST /api/sos and show immediate confirmation + countdown and contact list.

Show live status updates and allow manual cancellation.

Display first-aid advice modal returned from AI endpoint.

🛡️ Security & Privacy

Passwords must be stored hashed (bcrypt recommended).

Use HTTPS in production.

Verify and validate all location and user-submitted inputs.

Implement rate limiting and logging for emergency endpoints.

🧪 Testing

Use Postman or Insomnia to test APIs.

Add unit tests for critical services (auth, SOS dispatch) using Jest / Supertest.

Add E2E tests for critical user flows using Cypress (optional).

♻️ Deployment (short)

Backend: host on Render / Heroku / DigitalOcean; connect to managed MySQL (AWS RDS / PlanetScale).

Frontend: deploy to Netlify / Vercel.

Add CI/CD pipeline (GitHub Actions) to run lint, tests, and deploy on push to main.

🤝 Contributing

Fork the repo

Create a feature branch: git checkout -b feat/my-feature

Commit changes: git commit -m "feat: add ..."

Push and create a Pull Request

Please open issues for bugs or feature requests. Add tests for new features. moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
