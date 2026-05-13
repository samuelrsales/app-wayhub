#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('\n========== VERSION GENERATION ==========');
console.log('Time:', new Date().toISOString());
console.log('CWD:', process.cwd());
console.log('Node version:', process.version);
console.log('Environment:', {
  VERCEL: process.env.VERCEL,
  VERCEL_ENV: process.env.VERCEL_ENV,
  VERCEL_GIT_COMMIT_SHA: process.env.VERCEL_GIT_COMMIT_SHA ? '***' : 'not set',
  CI: process.env.CI ? 'true' : 'false'
});

// Tenta obter hash do commit mais recente
let commitHash = '';

// Primeiro tenta usar variável de ambiente da Vercel (mais confiável)
if (process.env.VERCEL_GIT_COMMIT_SHA) {
  commitHash = process.env.VERCEL_GIT_COMMIT_SHA.substring(0, 7);
  console.log('[Build] ✓ Commit hash from VERCEL_GIT_COMMIT_SHA:', commitHash);
} else {
  // Fallback para git local
  try {
    commitHash = execSync('git rev-parse --short HEAD', {
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'pipe'],
      cwd: path.join(__dirname, '..')
    }).trim();
    console.log('[Build] ✓ Commit hash from git:', commitHash);
  } catch (error) {
    console.log('[Build] ! Git not available, using timestamp only');
    console.log('   Error:', error.message);
    // Git não disponível - usa só timestamp
  }
}

// Gera versão baseada em timestamp e hash
const timestamp = Date.now();
const version = commitHash ? `${timestamp}-${commitHash}` : timestamp.toString();

const versionData = {
  version,
  timestamp: new Date().toISOString(),
  commit: commitHash || 'unknown'
};

const publicDir = path.join(__dirname, '..', 'public');
const versionFile = path.join(publicDir, '_version.json');

console.log('\nPaths:');
console.log('  publicDir:', publicDir);
console.log('  versionFile:', versionFile);

// Cria a pasta public se não existir
try {
  if (!fs.existsSync(publicDir)) {
    console.log('[Build] Creating directory:', publicDir);
    fs.mkdirSync(publicDir, { recursive: true });
  }
  console.log('[Build] ✓ Directory exists:', publicDir);
} catch (error) {
  console.error('[Build] ✗ Error creating public directory:', error.message);
  process.exit(1);
}

// Escreve o arquivo de versão
try {
  fs.writeFileSync(versionFile, JSON.stringify(versionData, null, 2));
  console.log('[Build] ✓ Version file written');
  console.log('\nGenerated version data:');
  console.log('  version:', versionData.version);
  console.log('  timestamp:', versionData.timestamp);
  console.log('  commit:', versionData.commit);
  console.log('========================================\n');
} catch (error) {
  console.error('[Build] ✗ Error writing version file:', error.message);
  process.exit(1);
}
