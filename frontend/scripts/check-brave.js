#!/usr/bin/env node

const os = require('os');
const fs = require('fs');
const path = require('path');

function checkBrave() {
  console.log('🔍 Verificando instalación de Brave Browser...\n');
  
  const platform = os.platform();
  const possiblePaths = [];
  
  if (platform === 'darwin') {
    // macOS
    possiblePaths.push(
      '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
      '/Applications/Brave Browser Beta.app/Contents/MacOS/Brave Browser Beta',
      '/Applications/Brave Browser Dev.app/Contents/MacOS/Brave Browser Dev'
    );
  } else if (platform === 'win32') {
    // Windows
    const programFiles = process.env['ProgramFiles'] || 'C:\\Program Files';
    const programFilesX86 = process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)';
    
    possiblePaths.push(
      path.join(programFiles, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe'),
      path.join(programFilesX86, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe'),
      path.join(os.homedir(), 'AppData', 'Local', 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe')
    );
  } else {
    // Linux
    possiblePaths.push(
      '/usr/bin/brave-browser',
      '/usr/bin/brave',
      '/opt/brave.com/brave/brave-browser',
      '/snap/bin/brave'
    );
  }
  
  console.log(`Sistema operativo: ${platform}`);
  console.log('Buscando Brave en las siguientes ubicaciones:\n');
  
  let braveFound = false;
  
  for (const bravePath of possiblePaths) {
    try {
      if (fs.existsSync(bravePath)) {
        console.log(`✅ ENCONTRADO: ${bravePath}`);
        braveFound = true;
      } else {
        console.log(`❌ No encontrado: ${bravePath}`);
      }
    } catch (error) {
      console.log(`❌ Error verificando: ${bravePath}`);
    }
  }
  
  console.log('\n' + '='.repeat(60));
  
  if (braveFound) {
    console.log('🎉 ¡Brave Browser encontrado!');
    console.log('\nPuedes ejecutar los tests con:');
    console.log('  npm run test:brave              # Tests con interfaz');
    console.log('  npm run test:brave-headless     # Tests sin interfaz');
    console.log('  npm run test:brave-coverage     # Tests con cobertura');
  } else {
    console.log('⚠️  Brave Browser no encontrado.');
    console.log('\nOpciones:');
    console.log('1. Instalar Brave desde: https://brave.com/download/');
    console.log('2. Usar Chrome: npm test');
    console.log('3. Configurar manualmente:');
    console.log('   export CHROME_BIN="/ruta/a/brave"');
    console.log('   npm run test:brave');
  }
  
  console.log('\n' + '='.repeat(60));
}

checkBrave();