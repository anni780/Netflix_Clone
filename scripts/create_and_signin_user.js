// create_and_signin_user.js
// Usage: node scripts/create_and_signin_user.js [email] [password]

const API_KEY = "AIzaSyBIhBiO3flFpAcL2Fm_Ef22QQo6udFp5b4";
const email = process.argv[2] || "test@example.com";
const password = process.argv[3] || "Test1234!";

async function post(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}

(async () => {
  try {
    console.log(`Using email=${email}`);
    // Try to create the user
    let url = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`;
    let data = await post(url, { email, password, returnSecureToken: true });
    if (data.error) {
      const msg = data.error.message || JSON.stringify(data.error);
      if (msg.includes("EMAIL_EXISTS")) {
        console.log("User already exists. Signing in...");
      } else {
        console.error("Error creating user:", msg);
        process.exit(1);
      }
    } else {
      console.log("User created.");
      console.log("localId:", data.localId);
    }

    // Sign in
    url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`;
    data = await post(url, { email, password, returnSecureToken: true });
    if (data.error) {
      console.error("Sign-in error:", data.error.message || JSON.stringify(data.error));
      process.exit(1);
    }

    console.log("Signed in successfully.");
    console.log("idToken:", data.idToken);
    console.log("refreshToken:", data.refreshToken);
    console.log("expiresIn:", data.expiresIn);
    console.log("localId:", data.localId);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
