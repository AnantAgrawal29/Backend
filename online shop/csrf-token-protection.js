// 1. Install dotenv // bash - npm install dotenv
// 2. Create a .env file in your project root (same level as app.js):
// CSRF_SECRET=91394dac23f2fb3e0babf7eb4a740518b95934b09a5a4923ee84ca34b469e7f0
// SESSION_SECRET=generate_another_random_one_for_this
// MONGO_URI=mongodb://localhost:27017/yourdbname

// Generate random secrets with:
// bash // node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
// Run it twice — once for CSRF_SECRET, once for SESSION_SECRET. Keep them different from each other.
// 3. Load it at the very top of app.js — before anything else uses process.env:
// require('dotenv').config();
// 4. Replace your hardcoded values:
// getSecret: (req) => process.env.CSRF_SECRET,
// And wherever you currently have your session setup and Mongo connection string hardcoded, swap those too:
// mongoose.connect(process.env.MONGO_URI);
// app.use(session({
// secret: process.env.SESSION_SECRET,
// ...
// }));
// 5. Create .gitignore in your project root (if you don't have one) and add:
// .env // node_modules/
