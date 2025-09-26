<template>
  <div class="signup-container">
    <h2>Create Account</h2>
    <form @submit.prevent="handleSubmit">
      <input v-model="form.fullName" type="text" placeholder="Full Name" required />
      <input v-model="form.email" type="email" placeholder="Email" required />
      <input v-model="form.purpose" type="text" placeholder="Purpose" required />

      <label>
        <input v-model="form.acceptedSubscription" type="checkbox" />
        Accept Subscription
      </label>

      <button type="submit">Sign Up</button>
    </form>
  </div>
</template>

<script>
export default {
  name: "Signup",
  data() {
    return {
      form: {
        fullName: "",
        email: "",
        purpose: "",
        acceptedSubscription: false,
      },
    };
  },
  methods: {
    async handleSubmit() {
      try {
        const res = await fetch("http://localhost:3000/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(this.form),
        });

        const json = await res.json();
        console.log("✅ Response:", json);

        alert(`${json.message}\nWelcome, ${json.user.fullName}!`);
      } catch (err) {
        console.error("❌ Error:", err);
        alert("Signup failed. Please try again.");
      }
    },
  },
};
</script>

<style scoped>
body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #667eea, #764ba2);
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0;
}

.signup-container {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  width: 350px;
}

.signup-container h2 {
  text-align: center;
  margin-bottom: 1.5rem;
  color: #333;
}

.signup-container input[type="text"],
.signup-container input[type="email"],
.signup-container input[type="password"],
.signup-container input[type="checkbox"] {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
  box-sizing: border-box;
}

.signup-container label {
  font-size: 0.9rem;
  color: #555;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 5px;
}

.signup-container button {
  width: 100%;
  padding: 12px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  margin-top: 15px;
  transition: background 0.3s ease;
}

.signup-container button:hover {
  background: #5563c1;
}
</style>
