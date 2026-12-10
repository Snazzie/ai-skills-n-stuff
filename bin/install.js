#!/usr/bin/env node
'use strict';

const { spawnSync } = require('node:child_process');

function run(args) {
  const result = spawnSync('omp', args, { stdio: 'inherit' });
  if (result.error) {
    console.error(`Could not run omp: ${result.error.message}. Install OMP and ensure it is on PATH.`);
    process.exit(1);
  }
  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
}

run(['plugin', 'marketplace', 'add', 'Snazzie/ai-skills-n-stuff']);
run(['plugin', 'install', 'snazzies-omp-backup@snazzies-ai-skills-n-stuff']);
const thirdParty = require('../third-party-skills.json');
for (const { source, skills } of thirdParty) {
  const result = spawnSync(
    'npx',
    ['--yes', 'skills', 'add', source, '--skill', ...skills, '--global', '--yes'],
    { stdio: 'inherit' },
  );
  if (result.error || result.status !== 0) {
    console.error(`Failed to install third-party skills from ${source}.`);
    process.exit(result.status || 1);
  }
}

console.log('Restart or reload OMP if needed to discover the skills.');
