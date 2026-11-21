# Hero Avatar and Name Styling

## What will change
- Remove the avatar's rectangular presentation and place the subject directly over the page background.
- Make the existing avatar a transparent cutout; the current PNG has no alpha channel, so its background needs to be removed.
- Add a diffused violet glow behind the subject and a bottom fade so the cutout blends into the page.
- Replace the rainbow name effect with a readable, static deep-purple-to-violet gradient and a restrained violet glow.

## Technical approach
- Update the existing avatar asset and adjust the hero markup/styles without changing other sections.
- Use the existing global stylesheet for the name treatment and an accessible CSS mask/gradient for the avatar fade.
- Keep the name animation-free to match the requested refined look.
