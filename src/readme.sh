#!/usr/bin/env bash
# Adds the city at the end of the README, only once. Nothing already written is changed.
set -euo pipefail

remote="${REMOTE_URL:-$GITHUB_SERVER_URL/$GITHUB_REPOSITORY.git}"
auth="$(printf 'x-access-token:%s' "$GITHUB_TOKEN" | base64 | tr -d '\n')"
export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=http.extraheader GIT_CONFIG_VALUE_0="AUTHORIZATION: basic $auth"

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
git clone -q --depth 1 "$remote" "$work"
cd "$work"

file="$(git ls-files | grep -iE '^readme\.md$' | head -n 1 || true)"
file="${file:-README.md}"
if [ -f "$file" ] && grep -q "$BRANCH/city-" "$file"; then
  echo "The city is already in $file"
  exit 0
fi

images="https://raw.githubusercontent.com/$GITHUB_REPOSITORY/$BRANCH"
# Without a final line break, the city would stick to the last paragraph.
if [ -s "$file" ] && [ -n "$(tail -c 1 "$file")" ]; then echo >> "$file"; fi
cat >> "$file" <<BLOCK

<a href="https://github.com/Addydx/rooftop-run">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="$images/city-dark.svg">
    <img src="$images/city-light.svg" alt="My contributions as an animated city" width="100%">
  </picture>
</a>
BLOCK
git add -- "$file"
git -c user.name='github-actions[bot]' \
  -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
  commit -q -m 'Add my city to the README'
git push -q origin HEAD
echo "Added the city to $file"
