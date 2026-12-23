// Points agents from every page to the plain-text profile (https://llmstxt.org/).
const llmsTxtLink = [{ key: 'Link', value: '</llms.txt>; rel="describedby"; type="text/plain"' }];

/** @type {import('next').NextConfig} */
const nextConfig = {
    async headers() {
        return [
            { source: '/', headers: llmsTxtLink },
            { source: '/skills/:key', headers: llmsTxtLink },
        ];
    },
};

export default nextConfig;
