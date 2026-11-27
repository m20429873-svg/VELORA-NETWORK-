
const config = window.VELORA_CONFIG || {};

const SERVER_IP = config.serverHost || "velorabox.play.jumphosting.cloud";

const pages = ["home", "stats", "map", "support", "news"];

const nav = document.getElementById("mainNav");
const toast = document.getElementById("toast");

// عرض رسالة صغيرة للمستخدم
function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// التنقل بين صفحات الموقع
function openPage(name) {
  if (!pages.includes(name)) return;

  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === `page-${name}`);
  });

  document.querySelectorAll("[data-page]").forEach(link => {
    link.classList.toggle("active", link.dataset.page === name);
  });

  if (nav) nav.classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// تشغيل روابط التنقل
document.querySelectorAll("[data-page]").forEach(element => {
  element.addEventListener("click", () => {
    openPage(element.dataset.page);
  });
});

// فتح وإغلاق قائمة الجوال
const menuToggle = document.getElementById("menuToggle");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

// عرض عنوان السيرفر
const serverAddress = document.getElementById("serverAddress");

if (serverAddress) {
  serverAddress.textContent = SERVER_IP;
}

// نسخ عنوان السيرفر
const copyButton = document.getElementById("copyAddress");

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SERVER_IP);
      showToast("تم نسخ عنوان السيرفر بنجاح");
    } catch {
      showToast("انسخ العنوان يدوياً: " + SERVER_IP);
    }
  });
}

// زر تسجيل الدخول
const loginButton = document.getElementById("loginButton");

if (loginButton) {
  loginButton.addEventListener("click", () => {
    showToast("تسجيل Discord وربط Minecraft سيتم تفعيله بعد إعداد Supabase");
  });
}

// جلب حالة سيرفر Minecraft Java
async function loadServerStatus() {
  const statusElement = document.getElementById("javaStatus");
  const countElement = document.getElementById("playerCount");
  const playersElement = document.getElementById("javaPlayers");

  try {
    const response = await fetch(
      `https://api.mcsrvstat.us/3/${encodeURIComponent(SERVER_IP)}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Server status unavailable");
    }

    const data = await response.json();

    if (data.online) {
      if (statusElement) {
        statusElement.textContent = "ONLINE";
        statusElement.style.color = "#35e6a1";
      }

      const online = data.players?.online ?? 0;
      const max = data.players?.max ?? "—";

      if (countElement) {
        countElement.textContent = `${online} / ${max}`;
      }

      if (playersElement) {
        playersElement.textContent = "السيرفر يعمل ويستقبل اللاعبين";
      }
    } else {
      if (statusElement) {
        statusElement.textContent = "OFFLINE";
        statusElement.style.color = "#ff7585";
      }

      if (countElement) {
        countElement.textContent = "0";
      }

      if (playersElement) {
        playersElement.textContent = "السيرفر غير متصل حالياً";
      }
    }
  } catch (error) {
    if (statusElement) statusElement.textContent = "غير متاح";
    if (countElement) countElement.textContent = "—";

    if (playersElement) {
      playersElement.textContent = "تعذر جلب حالة السيرفر";
    }
  }
}

// تحديث الحالة كل دقيقة
loadServerStatus();
setInterval(loadServerStatus, 60000);

// روابط الموقع من الإعدادات
document.querySelectorAll("[data-discord-link]").forEach(link => {
  link.href = config.discordInvite || "https://discord.gg/pv89H7QBm5";
});

document.querySelectorAll("[data-store-link]").forEach(link => {
  link.href = config.storeUrl || "https://m20429873-svg.github.io/Velorashop/store.html";
});
