# On web, Space doesn't press a `Pressable` whose role is checkbox, radio, switch or tab

A `Pressable` with `role="button"` is pressed by Enter and by Space, as a browser's own button is. With `role="checkbox"`, `"radio"`, `"switch"` or `"tab"`, Enter presses it but Space doesn't: `onPress` isn't called, and the page scrolls instead. The WAI-ARIA Authoring Practices have Space toggle a [checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) and a [switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/), check a [radio button](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) and activate a [tab](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/), and Space presses a browser's own checkbox and radio button.

Versions: react-native-web 0.21.4, and `master` at 18668de reads the same; react-dom 19.3.0, React Native 0.88.1, Expo SDK 58 (`expo` 58.0.26). Seen in Chrome 157 on Linux.

## Steps

1. `npm install`
2. `npx expo start --web`
3. Press Tab until the `role="checkbox"` control has focus, then press Space.
4. Press Enter.
5. Do the same with each of the other controls.

`App.tsx` renders a `Pressable` for each of `button`, `checkbox`, `radio`, `switch` and `tab`, each counting its `onPress` calls, and a line above them showing how far the page has scrolled.

## Expected

Space calls `onPress` once on each control and leaves the page where it is, as it does on `role="button"`. Enter calls it too.

## Actual

On `role="button"`, Space calls `onPress` and the page stays put. On the other four, Space doesn't call it, and the page scrolls (525 px in an 800 × 600 window). Enter calls `onPress` on all five.

## Cause

`isValidKeyPress` in `PressResponder` (`src/modules/usePressEvents/PressResponder.ts`) accepts Space only when the target is a `<button>` or has `role="button"`. For any other role the keydown starts no press, so the keyup calls no `onPress`, and nothing calls `preventDefault`, which leaves the browser to scroll. The `preventDefault` check in `onKeyDown` lists `button` and `menuitem`, but it's reached only for a key `isValidKeyPress` accepted.

Accepting Space for these four roles in both places makes Space press each control once without scrolling. `installed-package.patch` makes that change to the installed 0.21.4: `patch -p1 -d node_modules/react-native-web < installed-package.patch`, then `npx expo start --web --clear`.
