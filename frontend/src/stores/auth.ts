import { defineStore } from "pinia";
import { ref } from "vue";
import { login as loginApi } from "@/api/auth";

export const useAuthStore = defineStore("auth", () => {
  const token = ref(localStorage.getItem("token") || "");
  const user = ref<any>(null);

  async function login(username: string, password: string) {
    const res: any = await loginApi(username, password);
    token.value = res.data.accessToken;
    user.value = res.data.user;
    localStorage.setItem("token", res.data.accessToken);
    return res;
  }

  function logout() {
    token.value = "";
    user.value = null;
    localStorage.removeItem("token");
  }

  return { token, user, login, logout };
});
