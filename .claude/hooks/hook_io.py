"""Shared input and output handling for PreToolUse hooks."""

import json
import sys

BLOCK_EXIT_CODE = 2


def block(reason):
    """Stop the tool call and show the reason to Claude."""
    print(f"Blocked: {reason}", file=sys.stderr)
    sys.exit(BLOCK_EXIT_CODE)


def read_tool_input():
    """Return the tool call's input. Unreadable calls are blocked, not allowed."""
    try:
        return json.load(sys.stdin).get("tool_input") or {}
    except (ValueError, AttributeError) as error:
        block(f"the guard could not read the tool call ({error}).")
