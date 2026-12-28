#!/bin/bash
# Install outside the checkout as /usr/local/sbin/deploy-portfolio, owned by root.
# The SSH key can submit a commit ID, not a command, build context or image.
set -Eeuo pipefail
read -r -t 10 -n 41 revision
[[ $revision =~ ^[0-9a-f]{40}$ ]] || { echo 'Expected a commit SHA.' >&2; exit 1; }
exec </dev/null
exec 9>/run/lock/deploy-portfolio.lock
flock -w 120 9
cd /opt/docker

check_head() {
  git -C portfolio fetch --quiet origin refs/heads/main:refs/remotes/origin/main
  if [[ $(git -C portfolio rev-parse origin/main) != "$revision" ]]; then
    echo 'Skipping superseded commit.'
    exit 0
  fi
}

check_head
[[ $(git -C portfolio branch --show-current) == main ]]
[[ -z $(git -C portfolio status --porcelain) ]]
git -C portfolio merge-base --is-ancestor HEAD "$revision"
image=docker-portfolio:$revision
if ! docker image inspect "$image" >/dev/null 2>&1; then
  git -C portfolio archive "$revision" | docker build --tag "$image" -
fi
docker run --rm --network none "$image" nginx -t
check_head
previous=$(docker inspect --type container --format '{{.Image}}' docker-portfolio-1)
activate() {
  docker tag "$1" docker-portfolio:latest
  docker compose up --no-build --no-deps --detach portfolio
}
rollback() {
  trap - ERR
  echo 'Release failed, restoring the previous image.' >&2
  activate "$previous"
}
trap rollback ERR
activate "$image"
docker exec docker-proxy-1 curl --fail --silent --show-error --retry 5 --retry-connrefused \
  --max-time 5 http://portfolio:8080/ -o /dev/null
git -C portfolio merge --ff-only "$revision"
trap - ERR
echo "Deployed $revision"
