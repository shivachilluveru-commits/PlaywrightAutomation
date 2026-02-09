// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 10*1000,
  expect:{
    timeout: 6*1000,
  },
  reporter: 'html',
  use: {
    baseURL: "https://rahulshettyacademy.com/api/ecom/auth/login",
    
  browserName: "webkit",
  headless:false,
  screenshot: "on"
  
  },


});
