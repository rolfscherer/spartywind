/**
 * PM2 Deployment-Konfiguration fuer Produktion.
 *
 * Die Ports MUESSEN mit nginx.conf uebereinstimmen:
 *   - Angular SSR (Node)  -> 127.0.0.1:3500   (location / -> proxy_pass :3500)
 *   - REST API (server/)  -> 127.0.0.1:3501   (location /api/ -> proxy_pass :3501)
 *
 * Start:   pm2 start ecosystem.config.cjs
 * Reload:  pm2 reload ecosystem.config.cjs
 * Status:  pm2 status
 */
module.exports = {
  apps: [
    {
      name: 'spartywind-ssr',
      // Angular SSR build output (siehe package.json -> "serve:ssr:spartywind")
      script: 'dist/spartywind/server/server.mjs',
      exec_mode: 'fork',
      instances: 1,
      env: {
        NODE_ENV: 'production',
        // WICHTIG: server.ts nutzt process.env.PORT || 4000.
        // Ohne diese Variable wuerde der SSR-Server auf 4000 laufen und
        // nginx (-> :3500) liefe ins Leere (502 Bad Gateway).
        PORT: 3500,
      },
    },
    {
      name: 'spartywind-api',
      script: 'server/dist/index.js',
      exec_mode: 'fork',
      instances: 1,
      env: {
        NODE_ENV: 'production',
        // server/src/index.ts nutzt process.env.PORT || 3000.
        // nginx erwartet die API auf :3501.
        PORT: 3501,
      },
    },
  ],
};
