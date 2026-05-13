#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Tenta obter hash do commit mais recente
let commitHash = '';
try {
  commitHash = execSync('git rev-parse --short HEAD 2>/dev/null || echo ""', {
    encoding: 'utf-8',
    stdio: ['pipe', 'pipe', 'ignore']
  }).trim();
} catch {
  // Git não disponível ou não é um repo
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

// Cria a pasta public se não existir
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// Escreve o arquivo de versão
fs.writeFileSync(versionFile, JSON.stringify(versionData, null, 2));

console.log('[Build] Version file generated:', versionData);
