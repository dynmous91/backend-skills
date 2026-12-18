#!/bin/sh
set -eu

collection_dir=$(CDPATH= cd -P "$(dirname "$0")" && pwd -P)
if [ "$#" -ne 1 ] || [ ! -d "$1" ]; then
    echo "Usage: $0 /path/to/existing/project" >&2
    exit 1
fi

project_dir=$(CDPATH= cd -P "$1" && pwd -P)
set -- "$project_dir/.agents/skills" "$project_dir/.claude/skills"

# Check the collection and every destination before creating links.
for manifest in "$collection_dir"/*/SKILL.md; do
    skill_name=$(basename "$(dirname "$manifest")")
    source_skill="$collection_dir/$skill_name"
    resolved_source=$(CDPATH= cd -P "$source_skill" && pwd -P)
    for destination in "$@"; do
        target="$destination/$skill_name"
        if [ -e "$target" ] || [ -L "$target" ]; then
            if [ -d "$target" ] && [ "$(CDPATH= cd -P "$target" && pwd -P)" = "$resolved_source" ]; then
                continue
            fi
            echo "Existing skill has a different source: $target" >&2
            exit 1
        fi
    done
done

for destination in "$@"; do
    mkdir -p "$destination"
    for manifest in "$collection_dir"/*/SKILL.md; do
        skill_name=$(basename "$(dirname "$manifest")")
        target="$destination/$skill_name"
        if [ -d "$target" ]; then
            continue
        fi
        ln -s "$collection_dir/$skill_name" "$target"
    done
    echo "Engineering skills available in $destination"
done
