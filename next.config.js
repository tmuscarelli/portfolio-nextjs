// next.config.js
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '3.22.6.53',
        pathname: '/drupal/**',
      },
    ],
  },
};

