# How to Add Real Project Photos

All projects live in ONE place: the `PROJECTS` list inside `projects.html` (search for "PROJECT DATA").

## Steps

1. Make a folder for the project's photos, e.g. `photos/hillside/`, and copy the JPGs in.
   - Recommended size: about 1600px wide, JPG format (photos larger than ~500KB will load slowly).
2. In `projects.html`, find the project in the `PROJECTS` list and replace its `photos:` line with a list of your files:

```js
{ title: 'Modern Hillside Residence', category: 'Custom Home',
  desc: 'A ground-up custom home designed around natural light and hillside views.',
  photos: [
    'photos/hillside/1.jpg',
    'photos/hillside/2.jpg',
    { src: 'photos/hillside/3.jpg', caption: 'Kitchen — after' },  // captions are optional
    'photos/hillside/4.jpg',
  ] },
```

3. To add a brand-new project, copy one whole `{ title: ... },` block and edit it. To remove one, delete its block.

## Notes

- The first 3 photos appear on the project's square; the 4th becomes the darkened "+N" tile (N = how many more photos there are). If a project has 4 or fewer photos, a normal 4th photo is shown instead.
- Category filter buttons are generated automatically from each project's `category` — matching spelling groups projects together.
