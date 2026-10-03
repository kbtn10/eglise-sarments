/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingIncludes: {
    '/api/catechese/inscriptions/*/pdf': ['./src/assets/catechese/**/*'],
  },
};

export default nextConfig;
