import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  

  reactCompiler: true,

  devIndicators: {
    position: "bottom-right",
  },
  typedRoutes: true,

images: {
 remotePatterns:[
  {
    protocol: "https",
    hostname:"images.unsplash.com"
  },
 ] 
}
};
export default nextConfig;
