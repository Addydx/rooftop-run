<h1 align="center">Rooftop Run 🦁</h1>

<p align="center">Your year on GitHub as an animated city, with a lion jumping from roof to roof.</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/city-dark.svg">
  <img src="./assets/city-light.svg" alt="A year of contributions drawn as an animated city" width="100%">
</picture>

- Every **building** is a week. The taller it is, the more you contributed.
- The **lit windows** are the days you were active.
- The **coins** are your best weeks.
- It follows the reader's theme: a sunny day in light mode, northern lights in dark mode.

## Add it to your profile

**[Add my city →](https://addydx.github.io/rooftop-run/)** Type your user, press the button and confirm the file on GitHub. The city appears at the end of your README in about a minute.

<details>
<summary>I'd rather do it by hand</summary>

**1.** In your profile repository (the one named like your user), create `.github/workflows/city.yml`:

```yaml
name: City

on:
  workflow_dispatch:
  schedule:
    - cron: "17 3 * * *"

permissions:
  contents: write

jobs:
  city:
    runs-on: ubuntu-latest
    steps:
      - uses: Addydx/rooftop-run@v1
```

**2.** Open the **Actions** tab, choose **City** and press **Run workflow**. After that it updates every night.

**3.** Paste this in your `README.md`, replacing `YOUR_USER` in both addresses:

```html
<a href="https://github.com/Addydx/rooftop-run">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/YOUR_USER/YOUR_USER/rooftop-run/city-dark.svg">
    <img src="https://raw.githubusercontent.com/YOUR_USER/YOUR_USER/rooftop-run/city-light.svg" alt="My contributions as an animated city" width="100%">
  </picture>
</a>
```

The link helps other people find the project. Remove it if you prefer.

</details>

## Options

| Option | What it does | Default |
| :-- | :-- | :-- |
| `mascot` | Emoji that runs across the roofs | 🦁 |
| `language` | Language of the caption: `en` or `es` | `en` |
| `user` | GitHub user to draw | Owner of the repository |
| `readme` | With `true`, adds the city at the end of your README, only once | `false` |
| `branch` | Branch where the images are published | `rooftop-run` |

```yaml
      - uses: Addydx/rooftop-run@v1
        with:
          mascot: 🐸
          language: es
```

The action replaces everything in `branch` on each run, so use one that holds nothing else. It refuses to write to your default branch.

## Run it on your computer

You need Node.js 22 and a GitHub token in `GITHUB_TOKEN`. There is nothing to install.

```bash
node src/main.mjs YOUR_USER dist
```

## Contributing

Ideas and new themes are welcome. Open an issue, or send a pull request after running `npm test`.

Made in Oaxaca, Mexico by [Alex Méndez](https://github.com/Addydx). [MIT License](LICENSE).
