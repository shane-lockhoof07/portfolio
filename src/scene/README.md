The moving scene in the home page header.

- `moon-base/` holds modules copied unchanged from the
  [moon-base](https://github.com/shane-lockhoof07/moon-base) repo (`web/`, commit 344392b). To
  update them, copy the same files again.
- `hero.js` builds the scene from that app's demo data, without its panels.
- `batch.js` draws it in about an eighth of the calls, so slow phones keep up. Run `npm test` after
  copying new modules.
- `src/assets/hero.png` is a still of the same scene. It shows first, and stays if the scene can't
  or shouldn't run.
