# RailRadar Train Route

A small web app for looking up a train by number, viewing its full scheduled route, and downloading the route as JSON. The RailRadar API key stays on the server and is never sent to the browser.

## Run locally

1. Install Node.js 20 or newer.
2. Install the app dependency:

   ```sh
   npm install
   ```

3. Copy `.env.example` to `.env` and set your key:

   ```env
   RAILRADAR_API_KEY=rg_your_api_key_here
   ```

4. Start the app:

   ```sh
   npm start
   ```

5. Open <http://localhost:3000>.

Enter a train number, choose regional languages 1 and 2, and press **Generate JSON**. The app fetches the English schedule and selected language data, then downloads a JSON file using `public/route-template.json` as its format. It updates fields populated by the API and retains the other template fields. Distances are rounded to the nearest kilometer. The supplied railway photo is used as the page background.

The app uses RailRadar's `GET /v1/trains/{number}?haltsOnly=true` schedule endpoint. See <https://railradar.in/docs/get-train-details> for API details.

## Deploy to Vercel

1. Import the project into Vercel from its Git repository.
2. In the Vercel project settings, add `RAILRADAR_API_KEY` as an environment variable for the environments you will deploy. Do not commit `.env`.
3. Deploy with the default static and Node.js Function settings. The files in `public/` serve the app, and `api/trains/[number].js` handles train requests.

The local development command remains `npm start`. The API key must be configured in Vercel before train lookups will work.
