import type { NextConfig } from "next";

const RESUME_DOWNLOAD_NAME = "CV_Maulana Faris Al Ghifari.pdf";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/resume.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: `attachment; filename="${RESUME_DOWNLOAD_NAME}"`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
