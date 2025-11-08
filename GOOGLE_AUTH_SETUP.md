# Google Authentication Setup Guide

## ✅ Code Changes Complete!

The code for Google OAuth is already implemented. Now you just need to configure it in Google Cloud Console and Supabase.

---

## Step 1: Create Google OAuth Credentials

### 1.1 Go to Google Cloud Console
- Visit: https://console.cloud.google.com/
- Sign in with your Google account

### 1.2 Create a New Project (or use existing)
- Click the project dropdown at the top
- Click "New Project"
- Name: `TeacherKhuji` (or any name)
- Click "Create"

### 1.3 Enable Google+ API
- In the left sidebar, go to **APIs & Services** → **Library**
- Search for "Google+ API"
- Click on it and click **"Enable"**

### 1.4 Create OAuth Credentials
- Go to **APIs & Services** → **Credentials**
- Click **"Create Credentials"** → **"OAuth client ID"**
- If prompted, configure the OAuth consent screen:
  - Choose **"External"**
  - App name: `TeacherKhuji`
  - User support email: your email
  - Developer contact: your email
  - Click **"Save and Continue"** through all steps

### 1.5 Configure OAuth Client
- Application type: **"Web application"**
- Name: `TeacherKhuji Web`
- **Authorized JavaScript origins**: Add these URLs:
  ```
  http://localhost:3002
  https://YOUR-PROJECT-ID.supabase.co
  ```
- **Authorized redirect URIs**: Add this URL:
  ```
  https://YOUR-PROJECT-ID.supabase.co/auth/v1/callback
  ```
  Replace `YOUR-PROJECT-ID` with your actual Supabase project ID (e.g., `oenfxzvqvgzuvxxxxvxh`)

- Click **"Create"**

### 1.6 Copy Credentials
You'll get:
- **Client ID** (looks like: `1234567890-abc123.apps.googleusercontent.com`)
- **Client Secret** (looks like: `GOCSPX-abc123xyz`)

**Save these!** You'll need them in the next step.

---

## Step 2: Configure Supabase

### 2.1 Open Supabase Dashboard
- Go to: https://supabase.com/dashboard
- Select your `teacher-khuji` project

### 2.2 Enable Google Provider
- Go to **Authentication** → **Providers**
- Find **Google** in the list
- Toggle it **ON** (enable it)

### 2.3 Add Google Credentials
- **Client ID**: Paste your Google Client ID
- **Client Secret**: Paste your Google Client Secret
- Click **"Save"**

### 2.4 Configure Redirect URLs
- Go to **Authentication** → **URL Configuration**
- **Site URL**: Set to your production URL (or `http://localhost:3002` for testing)
- **Redirect URLs**: Add these:
  ```
  http://localhost:3002/auth/callback
  http://localhost:3002/**
  ```
  (Add your production URL later when deploying)
- Click **"Save"**

---

## Step 3: Test Google Authentication

### 3.1 Restart Dev Server
```bash
npm run dev
```

### 3.2 Test Sign In
1. Go to: `http://localhost:3002/auth/signin`
2. Click **"Continue with Google"** button
3. You'll be redirected to Google's sign-in page
4. Choose your Google account
5. Grant permissions
6. You'll be redirected back to your app

### 3.3 Test Sign Up
1. Go to: `http://localhost:3002/auth/signup`
2. Click **"Continue with Google"** button
3. Same flow as above

---

## ✅ That's It!

Users can now sign in with their Google accounts in one click!

---

## Troubleshooting

### Error: "redirect_uri_mismatch"
- **Fix**: Make sure the redirect URI in Google Cloud Console exactly matches:
  ```
  https://YOUR-PROJECT-ID.supabase.co/auth/v1/callback
  ```

### Error: "Access blocked: This app's request is invalid"
- **Fix**: Make sure you enabled the Google+ API in Google Cloud Console

### Google button doesn't work
- **Fix**: 
  1. Check browser console for errors
  2. Verify you saved Google credentials in Supabase
  3. Make sure Google provider is enabled (toggled ON)

### Users get redirected but not signed in
- **Fix**: Check that the callback URL (`/auth/callback`) is in the Supabase redirect URLs list

---

## For Production Deployment

When you deploy to Vercel/Netlify:

1. **Update Google OAuth**:
   - Add your production URL to "Authorized JavaScript origins"
   - Add `https://your-domain.com/auth/callback` to "Authorized redirect URIs"

2. **Update Supabase**:
   - Add production URLs to "Redirect URLs"
   - Update "Site URL" to your production domain

3. **Update .env**:
   - Set `NEXT_PUBLIC_APP_URL` to your production URL
