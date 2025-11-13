const { spawn } = require('child_process');
const path = require('path');

const frontendDir = path.join(__dirname, 'frontend');

console.log('Starting Frontend Development Server...');
console.log(`Directory: ${frontendDir}`);

const npm = spawn('npm', ['run', 'dev'], {
  cwd: frontendDir,
  stdio: 'inherit',
  shell: true
});

npm.on('close', (code) => {
  console.log(`Frontend process exited with code ${code}`);
});

npm.on('error', (err) => {
  console.error('Error starting frontend:', err);
});
