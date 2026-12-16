import type { NextConfig } from "next";

const config: NextConfig = {
  async headers() {
    return [{
      source: "/resume.pdf",
      has: [{ type: "query", key: "download", value: "1" }],
      headers: [{
        key: "Content-Disposition",
        value: 'attachment; filename="Varunesh-S-Resume.pdf"',
      }],
    }];
  },
};

export default config;
