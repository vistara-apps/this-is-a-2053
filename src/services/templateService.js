export async function generateTemplates(brandKit, platforms) {
  // Simulate template generation
  return new Promise((resolve) => {
    setTimeout(() => {
      const templates = [];
      
      platforms.forEach(platform => {
        // Generate 5-8 templates per platform
        const count = Math.floor(Math.random() * 4) + 5;
        
        for (let i = 0; i < count; i++) {
          templates.push({
            id: `template_${platform}_${i}_${Date.now()}`,
            brandKitId: brandKit.id,
            platform: platform,
            thumbnailUrl: `https://picsum.photos/400/400?random=${Math.random()}`,
            figmaUrl: null,
            htmlSnapshot: '<div>Template placeholder</div>',
            createdAt: new Date().toISOString()
          });
        }
      });
      
      resolve(templates);
    }, 3000);
  });
}

export function downloadTemplate(template, format = 'png') {
  // Simulate template download
  console.log(`Downloading template ${template.id} as ${format}`);
  
  // In a real app, this would generate and download the actual file
  const link = document.createElement('a');
  link.href = template.thumbnailUrl;
  link.download = `template_${template.platform}_${template.id}.${format}`;
  link.click();
}