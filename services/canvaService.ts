export const CanvaService = {
  connect: async () => {
    console.log(`[Canva Service] Connecting to Canva API...`);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Canva connected successfully' });
      }, 1500);
    });
  },

  generateAsset: async (templateId: string, text: string) => {
    console.log(`[Canva Service] Generating asset from template ${templateId} with text: ${text}`);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, assetUrl: 'https://example.com/generated-asset.png' });
      }, 2000);
    });
  }
};
