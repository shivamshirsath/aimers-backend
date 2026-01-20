// api/get-drive-token.js
const { google } = require('googleapis');

export default async function handler(req, res) {
  try {
    const oauth2Client = new google.auth.OAuth2(
      process.env.DRIVE_CLIENT_ID,
      process.env.DRIVE_CLIENT_SECRET,
      "https://developers.google.com/oauthplayground" // Redirect URL
    );

    oauth2Client.setCredentials({
      refresh_token: process.env.DRIVE_REFRESH_TOKEN
    });

    // Get a fresh access token
    const response = await oauth2Client.getAccessToken();
    const accessToken = response.token;

    return res.status(200).json({ token: accessToken });
  } catch (error) {
    console.error("Auth Error:", error);
    return res.status(500).json({ error: "Failed to generate token" });
  }
}