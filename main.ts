// Copies the bot's post list into the runner's output directory.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Keep the bounty entry's post list in the bot directory and publish a copy.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyPostList(): void {
  // The output directory may not exist yet when the runner starts.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
}

try {
  copyPostList();
} catch (error) {
  // Report failures to the runner and use a nonzero status for automation.
  console.error('Failed to copy POSTS.json:', error);
  process.exit(1);
}
