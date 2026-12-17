// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   /* config options here */
//   experimental: {
//     agentFeedback: true,
//   },
//   cacheComponents: true,
//   partialPrefetching: true,
//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },
// };

// export default nextConfig;





/** @type {import('next').NextConfig} */
const nextConfig = {
  // ✅ Prisma-কে সার্ভার এক্সটার্নাল করুন যাতে বান্ডল না হয়
  serverExternalPackages: ["@prisma/client", "pg"],
};

export default nextConfig;