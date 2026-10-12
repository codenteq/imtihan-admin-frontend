require('dotenv').config();
const TerserPlugin = require('terser-webpack-plugin');

/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    swcMinify: true,
    output: 'standalone',
    i18n: {
        locales: ['tr'],
        defaultLocale: 'tr',
    },
    images: {
        remotePatterns: [
            {
                protocol: 'http',
                hostname: '**',
            },
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },
    webpack: (config, { isServer }) => {
        if (!isServer) {
            config.optimization.minimizer.push(
                new TerserPlugin({
                    terserOptions: {
                        compress: {
                            drop_console: true,
                            drop_debugger: true,
                            dead_code: true,
                            unused: true,
                            passes: 3, // Multiple passes for better compression
                            booleans: true, // Optimize boolean expressions
                            conditionals: true, // Optimize conditionals
                            sequences: true, // Optimize sequences
                            join_vars: true, // Join var declarations
                            reduce_funcs: true, // Optimize function calls
                        },
                        mangle: {
                            properties: {
                                regex: /^_/,
                            },
                        },
                        output: {
                            comments: false, // Remove comments
                        },
                    },
                })
            );
        }
        return config;
    },
};

module.exports = nextConfig;
