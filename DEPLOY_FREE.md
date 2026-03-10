# Free Deployment (Render + MongoDB Atlas)

## 1. MongoDB Atlas (Free)

1. Create a free cluster at https://www.mongodb.com/atlas
2. Create DB user and password
3. In Network Access add: `0.0.0.0/0` (or Render outbound IP if you want strict)
4. Copy connection string (URI)

## 2. Render (Free)

1. Open https://render.com and login with GitHub
2. Click `New` -> `Blueprint`
3. Select repo: `jaborovrasul092-ops/buildcontrol-platform`
4. Render will read `render.yaml` and create:
   - `buildcontrol-api` (Node backend)
   - `buildcontrol-web` (Static frontend)
5. In `buildcontrol-api` set env vars:
   - `MONGODB_URI` = your Atlas URI
   - `TELEGRAM_BOT_TOKEN` = your bot token (optional)
   - `REDIS_ENABLED` = `false`
6. Deploy the services

## 3. Connect Frontend to Backend

1. Open deployed static site files editor (or commit locally and push)
2. In `config.js` set:

```js
window.BUILDCONTROL_API_URL = "https://buildcontrol-api.onrender.com";
```

3. Commit and push changes

## 4. Verify

- Backend health: `https://buildcontrol-api.onrender.com/api/health`
- Frontend opens: `https://buildcontrol-web.onrender.com`
- Workers page should call deployed API
