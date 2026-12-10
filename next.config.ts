import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // الصور تتجهز في Cloudinary مباشرة (أسرع، وما تستهلك من حصة Vercel)
    loader: "custom",
    loaderFile: "./lib/cloudinary-loader.ts",
  },
};

export default nextConfig;
