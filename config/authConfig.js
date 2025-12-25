// config/authConfig.js - PING4SMS CONFIGURATION
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

let ping4smsConfig = null;

const initializePing4SMS = () => {
  try {
    console.log("🔑 Initializing Ping4SMS configuration");

    if (!process.env.PING4SMS_API_KEY || 
        !process.env.PING4SMS_SENDER_ID || 
        !process.env.PING4SMS_TEMPLATE_ID) {
      console.error("❌ Ping4SMS credentials are missing");
      throw new Error("Ping4SMS credentials not configured");
    }

    ping4smsConfig = {
      apiKey: process.env.PING4SMS_API_KEY.trim(),
      senderId: process.env.PING4SMS_SENDER_ID.trim(),
      templateId: process.env.PING4SMS_TEMPLATE_ID.trim(),
      route: process.env.PING4SMS_ROUTE || '2',
      apiUrl: process.env.PING4SMS_API_URL || 'https://site.ping4sms.com/api/smsapi'
    };

    console.log("✅ Ping4SMS configuration initialized successfully");
    console.log("📱 Sender ID:", ping4smsConfig.senderId);
    console.log("📋 Template ID:", ping4smsConfig.templateId);
    
    return ping4smsConfig;
  } catch (error) {
    console.error("❌ Ping4SMS initialization failed:", error.message);
    ping4smsConfig = null;
    return null;
  }
};

// Initialize Ping4SMS immediately
initializePing4SMS();

const getPing4SMSConfig = () => {
  if (!ping4smsConfig) {
    console.warn("⚠️ Ping4SMS not initialized, attempting to initialize now...");
    return initializePing4SMS();
  }
  return ping4smsConfig;
};

export { initializePing4SMS, getPing4SMSConfig };