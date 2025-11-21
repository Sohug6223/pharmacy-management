<template>
  <div class="login-page">
    <div class="login-card">
      <div class="text-center mb-6">
        <img src="/img/lock.png" class="login-card__icon" alt="Lock" />
        <h2>Pharmacy Management</h2>
      </div>

      <form @submit.prevent="handleSubmit">
        <label class="block">Username</label>
        <input
          type="text"
          placeholder="Enter username"
          v-model="formData.username"
          required
          class="login-input"
          ref="usernameInput"
        />

        <label class="block mt-3">Password</label>
        <input
          type="password"
          placeholder="Enter password"
          v-model="formData.password"
          required
          class="login-input"
          ref="passwordInput"
        />

        
        <div class="d-flex jc-between ai-center mt-3 mb-4">
          <label class="remember-me">
            <input type="checkbox" v-model="rememberMe" />
            <span class="ml-2">Remember Me</span>
          </label>
          <a href="#" class="forgot-password">Forgot Password?</a>
        </div>

        <TheButton :block="true" :loading="loggingIn" class="w-100">
          Login
        </TheButton>
      </form>
    </div>
  </div>
</template>

<script>
import TheButton from "../components/TheButton.vue";
import { showSuccessMessage, showErrorMessage } from "../utils/functions";

export default {
  data: () => ({
    formData: {
      username: "",
      password: ""
    },
    rememberMe: false,
    loggingIn: false
  }),
  components: { TheButton },
  methods: {
    handleSubmit() {
      const validUsername = "testuser";
      const validPassword = "123456";

      if (this.formData.username !== validUsername) {
        showErrorMessage("Wrong username! Try again.");
        this.$refs.usernameInput?.focus();
        return;
      }

      if (this.formData.password !== validPassword) {
        showErrorMessage("Wrong password! Try again.");
        this.$refs.passwordInput?.focus();
        return;
      }

      this.loggingIn = true;
      setTimeout(() => {
        localStorage.setItem("accessToken", "demo-token-123456");
        showSuccessMessage({ data: { message: "Login Successful! Welcome" } });
        this.$router.push("/dashboard");
        this.loggingIn = false;
      }, 800);
    }
  }
};
</script>

<style scoped>
.login-page {
  position: fixed;
  inset: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Segoe UI', sans-serif;
}

.login-card {
  width: 420px;
  background: white;
  border-radius: 16px;
  padding: 50px 40px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.2);
  text-align: center;
}

.login-card__icon {
  width: 90px;
  margin-bottom: 20px;
}

h2 {
  margin: 0 0 30px;
  font-size: 28px;
  color: #333;
}

.block {
  display: block;
  text-align: left;
  margin-bottom: 8px;
  font-weight: 600;
  color: #444;
}

.login-input {
  width: 100%;
  padding: 14px 16px;
  margin-bottom: 16px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 16px;
  transition: all 0.3s;
}

.login-input:focus {
  outline: none;
  border-color: #764ba2;
  box-shadow: 0 0 0 4px rgba(118, 75, 162, 0.15);
}

.remember-me {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #555;
  cursor: pointer;
}

.forgot-password {
  color: #764ba2;
  font-size: 14px;
  text-decoration: none;
}

.forgot-password:hover {
  text-decoration: underline;
}

.mt-3 { margin-top: 12px; }
.mb-4 { margin-bottom: 16px; }
.mb-6 { margin-bottom: 24px; }
</style>