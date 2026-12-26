#!/usr/bin/env bash
# Replaces $BRANCH with a single commit holding the images of the given folder.
set -euo pipefail

remote="${REMOTE_URL:-$GITHUB_SERVER_URL/$GITHUB_REPOSITORY.git}"
auth="$(printf 'x-access-token:%s' "$GITHUB_TOKEN" | base64 | tr -d '\n')"
export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=http.extraheader GIT_CONFIG_VALUE_0="AUTHORIZATION: basic $auth"

# The push replaces the branch, so never touch the default one.
default="$(git ls-remote --symref "$remote" HEAD | sed -n 's|^ref: refs/heads/\(.*\)	HEAD$|\1|p')"
case "$BRANCH" in
  "" | main | master | "$default")
    echo "rooftop-run: refusing to replace the branch '$BRANCH'. Pick another one." >&2
    exit 1 ;;
esac

cd "$1"
rm -rf .git
git init -q
git checkout -q -b "$BRANCH"
git add -- *.svg
git -c user.name='github-actions[bot]' \
  -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
  commit -q -m 'Update the city'
git push -q --force "$remote" "HEAD:refs/heads/$BRANCH"
echo "Published in the branch $BRANCH"
