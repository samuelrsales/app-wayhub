#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

try {
  console.log('[build] generating version file');
  
  // get commit hash
  let commitHash = 'unknown';
  
  if (process.env.VERCEL_GIT_COMMIT_SHA) {
    commitHash = process.env.VERCEL_GIT_COMMIT_SHA.substring(0, 7);
  } else {
    try {
      commitHash = execSync('git rev-parse --short HEAD', {
        encoding: 'utf-8',
        stdio: ['pipe', 'pipe', 'pipe'],
        cwd: path.join(__dirname, '..')
      }).trim();
    } catch (e) {
      // silent fail - use unknown
    }
  }

  const timestamp = Date.now();
  const version = commitHash !== 'unknown' ? `${timestamp}-${commitHash}` : timestamp.toString();
  
  const versionData = {
    version,
    timestamp: new Date().toISOString(),
    commit: commitHash
  };

  const publicDir = path.join(__dirname, '..', 'public');
  const versionFile = path.join(publicDir, '_version.json');

  // ensure public dir exists
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // write version file
  fs.writeFileSync(versionFile, JSON.stringify(versionData, null, 2));
  console.log('[build] version file created: ' + versionFile);
  process.exit(0);
  
} catch (err) {
  console.error('[build] error:', err.message);
  process.exit(1);
}
