#!/usr/bin/env python3
"""PreToolUse guard: limit an agent's Write and Edit calls to certain paths.

Usage: restrict_write.py <glob> [<glob> ...]

Globs are relative to the project root, and "*" also matches "/". Writes made
through Bash are not checked.
"""

import os
import sys
from fnmatch import fnmatchcase

from hook_io import block, read_tool_input


def path_from_root(file_path, project_root):
    """Resolve links and ".." so a path cannot disguise where it points."""
    root = os.path.realpath(project_root)
    return os.path.relpath(os.path.realpath(os.path.join(root, file_path)), root)


def is_allowed(relative_path, allowed_globs):
    return any(fnmatchcase(relative_path, glob) for glob in allowed_globs)


if __name__ == "__main__":
    allowed_globs = sys.argv[1:]
    file_path = read_tool_input().get("file_path")
    if not file_path:
        block("the tool call has no file path.")

    project_root = os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd()
    relative_path = path_from_root(file_path, project_root)
    if not is_allowed(relative_path, allowed_globs):
        block(f"this agent may only write to {allowed_globs} (tried: {relative_path}).")
