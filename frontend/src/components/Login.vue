<template>
  <div class="login-container">
    <h2>Login</h2>
    <form @submit.prevent="handleLogin">
      <input v-model="form.email" type="email" placeholder="Email" required />
      <input v-model="form.password" type="password" placeholder="Password" required />

      <button type="submit">Login</button>
    </form>
  </div>
</template>

<script>
export default {
  name: "Login",
  data() {
    return {
      form: {
        email: "",
        password: "",
      },
    };
  },
  methods: {
    async handleLogin() {
      try {
        const res = await fetch("http://localhost:3000/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(this.form),
        });

        const json = await res.json();
        console.log("✅ Response:", json);

        if (res.ok) {
          alert(`Welcome back, ${json.user.fullName}!`);
          // Save user session (optional)
          localStorage.setItem("user", JSON.stringify(json.user));
          // Redirect to Diary
          this.$router.push("/diary");
        } else {
          alert(json.error || "Login failed.");
        }
      } catch (err) {
        console.error("❌ Error:", err);
        alert("Something went wrong. Please try again.");
      }
    },
  },
};
</script>

<style scoped>
.login-container {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  width: 350px;
  margin: 0 auto;
  margin-top: 100px;
}

.login-container h2 {
  text-align: center;
  margin-bottom: 1.5rem;
  color: #333;
}

.login-container input[type="email"],
.login-container input[type="password"] {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
  box-sizing: border-box;
}

.login-container button {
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

.login-container button:hover {
  background: #5563c1;
}
</style>
