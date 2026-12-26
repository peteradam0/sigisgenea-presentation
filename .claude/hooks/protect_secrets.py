#!/usr/bin/env python3
"""PreToolUse guard: block tool calls that reference secret files.

Backs up permissions.deny in settings.json. It checks paths and commands, not
file contents, and cannot catch every possible Bash command.
"""

import re

from hook_io import block, read_tool_input

CHECKED_FIELDS = ("file_path", "path", "command", "glob")

# .env and .dev.vars with variants such as .env.production, but not *.example.
SECRET_FILE = re.compile(
    r"(?<![\w.-])\.(?:env|dev\.vars)(?!\.example\b)(?:\.[\w-]+)*(?![\w-])"
)


def references_secret(tool_input):
    return any(
        SECRET_FILE.search(str(tool_input.get(field, ""))) for field in CHECKED_FIELDS
    )


if __name__ == "__main__":
    if references_secret(read_tool_input()):
        block("this references a protected secret file. Ask the user to handle it.")
