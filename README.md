# The Last Parcel

Local Three.js camera preview for an animated short about a campus parcel desk.

## Run locally

Install Node.js, then run these commands from the project folder.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Select a camera using the buttons below the
16:9 frame, or press **1** for wide, **2** for Nila or **3** for the locker.
Use `npm run build` to build the site.

## Edit the set

- [Room and props](src/room.js) — counter, lamp, atrium window and background.
- [Nila and the locker](src/objects.js) — the robot body, individual eye meshes,
  drawer and envelope. Move the drawer group along its local Z axis. The
  envelope is a separate child group so it travels with the tray. The preview
  shows the drawer extended to expose the envelope.
- [Lighting](src/lighting.js) — warm key, window fill, lamp and shadow settings.
- [Camera views](src/cameras.js) — position, target and vertical field of view
  for each of the three shots.
