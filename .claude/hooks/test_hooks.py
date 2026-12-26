"""Run with: python3 -m unittest discover .claude/hooks"""

import json
import os
import subprocess
import sys
import unittest
from pathlib import Path

HOOKS_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = HOOKS_DIR.parents[1]
ALLOWED = 0
BLOCKED = 2


def run_hook(script, *args, stdin):
    return subprocess.run(
        [sys.executable, HOOKS_DIR / script, *args],
        input=stdin,
        text=True,
        capture_output=True,
        env={**os.environ, "CLAUDE_PROJECT_DIR": str(PROJECT_ROOT)},
    ).returncode


def run_with_input(script, *args, **tool_input):
    return run_hook(script, *args, stdin=json.dumps({"tool_input": tool_input}))


class ProtectSecretsTest(unittest.TestCase):
    def assert_result(self, expected, field, values):
        for value in values:
            with self.subTest(value):
                result = run_with_input("protect_secrets.py", **{field: value})
                self.assertEqual(result, expected)

    def test_blocks_secret_files(self):
        self.assert_result(
            BLOCKED, "file_path", ["/project/.env", ".env.production", ".dev.vars"]
        )

    def test_blocks_commands_that_name_secret_files(self):
        self.assert_result(
            BLOCKED,
            "command",
            ["cat .env", "cat ./.env.local | head", "cat '.env'", "cat .env.example .env"],
        )

    def test_allows_examples_and_similar_names(self):
        self.assert_result(
            ALLOWED, "file_path", [".env.example", ".dev.vars.example", "src/env.d.ts"]
        )

    def test_allows_ordinary_commands(self):
        self.assert_result(
            ALLOWED, "command", ["npm run build", "grep import.meta.env src"]
        )

    def test_blocks_unreadable_input(self):
        self.assertEqual(run_hook("protect_secrets.py", stdin="not json"), BLOCKED)


class RestrictWriteTest(unittest.TestCase):
    def assert_result(self, expected, file_path):
        result = run_with_input(
            "restrict_write.py", "src/*", "docs/features/*/spec.md", file_path=file_path
        )
        self.assertEqual(result, expected)

    def test_allows_matching_paths(self):
        self.assert_result(ALLOWED, "src/pages/index.astro")
        self.assert_result(ALLOWED, str(PROJECT_ROOT / "docs/features/001-site/spec.md"))

    def test_blocks_other_paths(self):
        self.assert_result(BLOCKED, "docs/features/001-site/adr.md")
        self.assert_result(BLOCKED, "/etc/hosts")

    def test_blocks_paths_that_climb_out_of_an_allowed_folder(self):
        self.assert_result(BLOCKED, "src/../.claude/settings.json")

    def test_blocks_missing_path(self):
        self.assertEqual(run_with_input("restrict_write.py", "*"), BLOCKED)


if __name__ == "__main__":
    unittest.main()
