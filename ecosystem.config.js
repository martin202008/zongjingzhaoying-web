module.exports = {
  apps: [
    {
      name: 'zongjing-web',
      cwd: '/home/ubuntu/zongjing-web',
      script: 'npm',
      args: 'start',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '768M',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      out_file: '/home/ubuntu/.pm2/logs/zongjing-web-out.log',
      error_file: '/home/ubuntu/.pm2/logs/zongjing-web-error.log',
      merge_logs: true,
    },
  ],
};
