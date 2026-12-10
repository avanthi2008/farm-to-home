import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/:locale(en|ta)/products/sheets",
        destination: "/:locale/products/single-side-banana-leaf",
        permanent: true,
      },
      {
        source: "/:locale(en|ta)/products/banana-leaf-sheets",
        destination: "/:locale/products/single-side-banana-leaf",
        permanent: true,
      },
      {
        source: "/:locale(en|ta)/products/leaf-sheets",
        destination: "/:locale/products/single-side-banana-leaf",
        permanent: true,
      },
      {
        source: "/:locale(en|ta)/banana-leaf-sheets",
        destination: "/:locale/products/single-side-banana-leaf",
        permanent: true,
      },
      {
        source: "/:locale(en|ta)/leaf-sheets",
        destination: "/:locale/products/single-side-banana-leaf",
        permanent: true,
      },
      {
        source: "/:locale(en|ta)/single-side-banana-leaf",
        destination: "/:locale/products/single-side-banana-leaf",
        permanent: true,
      },
      {
        source: "/:locale(en|ta)/products/round",
        destination: "/:locale/products/round-banana-leaf-plates",
        permanent: true,
      },
      {
        source: "/:locale(en|ta)/products/square",
        destination: "/:locale/products/square-banana-leaf-plates",
        permanent: true,
      },
      {
        source: "/:locale(en|ta)/products/rectangle",
        destination: "/:locale/products/rectangle-banana-leaf-plates",
        permanent: true,
      },
      {
        source: "/banana-leaf-sheets",
        destination: "/en/products/single-side-banana-leaf",
        permanent: true,
      },
      {
        source: "/leaf-sheets",
        destination: "/en/products/single-side-banana-leaf",
        permanent: true,
      },
      {
        source: "/single-side-banana-leaf",
        destination: "/en/products/single-side-banana-leaf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
