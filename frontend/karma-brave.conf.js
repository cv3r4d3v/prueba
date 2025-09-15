const baseConfig = require('./karma.conf.js');

module.exports = function (config) {
  // Cargar configuración base
  baseConfig(config);
  
  // Detectar Brave automáticamente
  const os = require('os');
  const fs = require('fs');
  const path = require('path');
  
  function findBravePath() {
    const platform = os.platform();
    const possiblePaths = [];
    
    if (platform === 'darwin') {
      // macOS - múltiples ubicaciones posibles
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
    
    // Buscar el primer path que existe
    for (const bravePath of possiblePaths) {
      try {
        if (fs.existsSync(bravePath)) {
          console.log(`✅ Brave encontrado en: ${bravePath}`);
          return bravePath;
        }
      } catch (error) {
        // Continuar buscando
      }
    }
    
    console.log('⚠️  Brave no encontrado automáticamente. Usando Chrome como fallback.');
    return null;
  }
  
  const bravePath = findBravePath();
  
  if (bravePath) {
    // Configurar Brave si se encontró
    config.set({
      customLaunchers: {
        ...config.customLaunchers,
        Brave: {
          base: 'Chrome',
          flags: [
            '--no-sandbox',
            '--disable-web-security',
            '--disable-features=VizDisplayCompositor',
            '--disable-dev-shm-usage'
          ]
        },
        BraveHeadless: {
          base: 'ChromeHeadless',
          flags: [
            '--no-sandbox',
            '--disable-web-security',
            '--disable-features=VizDisplayCompositor',
            '--headless',
            '--disable-gpu',
            '--disable-dev-shm-usage',
            '--remote-debugging-port=9222'
          ]
        }
      },
      browsers: ['Brave']
    });
    
    // Configurar variable de entorno para Chrome launcher
    process.env.CHROME_BIN = bravePath;
  } else {
    console.log('🔄 Usando Chrome como navegador por defecto');
  }
};