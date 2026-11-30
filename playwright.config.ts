import { defineConfig, devices } from "@playwright/test";

// Prasyarat: finance-api berjalan di http://localhost:8000 dengan database `finance` ter-migrasi.
// finance-web dinyalakan otomatis lewat webServer.
// Mode E2E_BASE_URL: bila variabel ini diisi, tes dijalankan terhadap aplikasi yang sudah berjalan
// (mis. stack Docker) di alamat tersebut, dan webServer tidak dinyalakan.
const externalBaseUrl = process.env.E2E_BASE_URL;

export default defineConfig({
  testDir: "./e2e",
  timeout: 60_000,
  // Dev server mengompilasi halaman saat pertama dibuka dan API meng-hash kata sandi; 5 detik bawaan terlalu
  // ketat bila beberapa spec mendaftar bersamaan.
  expect: { timeout: 15_000 },
  workers: 2,
  fullyParallel: false,
  retries: 0,
  reporter: "list",
  use: { baseURL: externalBaseUrl ?? "http://localhost:3000", trace: "retain-on-failure", ...devices["Desktop Chrome"] },
  webServer: externalBaseUrl
    ? undefined
    : {
        command: "npm run dev",
        url: "http://localhost:3000/login",
        reuseExistingServer: true,
        timeout: 120_000,
      },
});
