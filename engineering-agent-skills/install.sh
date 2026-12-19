#!/bin/sh
set -eu

collection_dir=$(CDPATH= cd -P "$(dirname "$0")" && pwd -P)
if [ "$#" -ne 1 ] || [ ! -d "$1" ]; then
    echo "Usage: $0 /path/to/existing/project" >&2
    exit 1
fi

project_dir=$(CDPATH= cd -P "$1" && pwd -P)

# The repository is organized into layers; installed names remain flat.
set -- "$collection_dir"/core-methodology/*/SKILL.md \
       "$collection_dir"/orchestration/*/SKILL.md \
       "$collection_dir"/domain-skills/*/SKILL.md

# Preflight all skills and destinations before modifying anything.
seen=' '
for manifest in "$@"; do
    if [ ! -f "$manifest" ]; then
        echo "Missing skill manifest: $manifest" >&2
        exit 1
    fi
    skill_name=$(basename "$(dirname "$manifest")")
    case "$seen" in
        *" $skill_name "*) echo "Duplicate skill name: $skill_name" >&2; exit 1 ;;
    esac
    seen="$seen$skill_name "
    source_skill=$(CDPATH= cd -P "$(dirname "$manifest")" && pwd -P)
    for destination in "$project_dir/.agents/skills" "$project_dir/.claude/skills"; do
        target="$destination/$skill_name"
        if [ -L "$target" ] || [ -e "$target" ]; then
            if [ -d "$target" ] && [ "$(CDPATH= cd -P "$target" && pwd -P)" = "$source_skill" ]; then
                continue
            fi
            # Safely migrate only an old, dangling absolute link created by the
            # previous installer for this exact checkout. Preserve other sources.
            if [ -L "$target" ] && [ ! -e "$target" ] &&
               [ "$(readlink "$target")" = "$collection_dir/$skill_name" ]; then
                continue
            fi
            echo "Existing skill has a different source: $target" >&2
            exit 1
        fi
    done
done

for destination in "$project_dir/.agents/skills" "$project_dir/.claude/skills"; do
    mkdir -p "$destination"
    for manifest in "$@"; do
        skill_name=$(basename "$(dirname "$manifest")")
        source_skill=$(CDPATH= cd -P "$(dirname "$manifest")" && pwd -P)
        target="$destination/$skill_name"
        if [ -d "$target" ]; then
            continue
        fi
        if [ -L "$target" ] && [ ! -e "$target" ] &&
           [ "$(readlink "$target")" = "$collection_dir/$skill_name" ]; then
            rm "$target"
        fi
        ln -s "$source_skill" "$target"
    done
    echo "Engineering skills available in $destination"
done
