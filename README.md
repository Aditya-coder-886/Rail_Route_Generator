# RailRadar Train Route

A small web app for looking up a train by number, viewing its full scheduled route, and downloading the route as JSON. The RailRadar and Sarvam API keys stay on the server and are never sent to the browser.

## Run locally

1. Install Node.js 20 or newer.
2. Install the app dependency:

   ```sh
   npm install
   ```

3. Copy `.env.example` to `.env` and set both API keys:

   ```env
   RAILRADAR_API_KEY=rg_your_api_key_here
   SARVAM_API_KEY=your_sarvam_api_key_here
   ```

4. Start the app:

   ```sh
   npm start
   ```

5. Open <http://localhost:3000>.

Enter a train number, choose languages for slots 1 and 2 (English is available in both), and press **Generate JSON**. The app fetches the English schedule and selected language data, then downloads a JSON file using `public/route-template.json` as its format. Hindi train names, route text, and station names are populated from the matching Hindi schedule on every export, regardless of the selected languages. When RL2 train or station data is missing or still in English, the app translates those values into the selected RL2 language using Sarvam's `sarvam-translate:v1` API. The Sarvam key is used only on the server and must be configured as `SARVAM_API_KEY`; translations require network access and may consume API quota. If Sarvam translation fails, JSON generation continues, translation-dependent RL2 fields are left blank, and the app displays a warning. `tr_zone` uses a zone supplied by the schedule API when available; otherwise, it matches each station code against the station-zone table extracted from `zone/zone data.pdf`. If a code occurs more than once in that table, the station name is used to disambiguate it; unresolved matches are left blank. It fills the via fields with up to three intermediate stations, formats the RL1/RL2 route fields in their selected languages, spells out the train number, and generates the English, Hindi, RL1, and RL2 welcome messages from the selected train's details for every stop. English train names, route/via values, and message-1 text are output in uppercase. The final stop also receives localized route-termination messages in `f_msg1_hi`, `f_msg1_en`, `f_msg1_rl1`, and `f_msg1_rl2`; these messages are left unchanged on all earlier stops. Departure instructions and station-board labels are also localized for RL1 and RL2. It retains the other template fields. Distance fractions are truncated rather than rounded. The supplied railway photo is used as the page background.

The app uses RailRadar's `GET /v1/trains/{number}?haltsOnly=true` schedule endpoint. See <https://railradar.in/docs/get-train-details> for API details.

## Deploy to Vercel

1. Import the project into Vercel from its Git repository.
2. In the Vercel project settings, add `RAILRADAR_API_KEY` and `SARVAM_API_KEY` as environment variables for the environments you will deploy. Do not commit `.env`.
3. Deploy with the default static and Node.js Function settings. The files in `public/` serve the app, while `api/trains/[number].js` and `api/translate.js` handle train and translation requests.

The local development command remains `npm start`. The API key must be configured in Vercel before train lookups will work.
