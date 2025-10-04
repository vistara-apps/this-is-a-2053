export async function generateContentCalendar(brandKit, industry) {
  // Simulate calendar generation with industry-specific content
  return new Promise((resolve) => {
    setTimeout(() => {
      const postTypes = getIndustryPostTypes(industry);
      const calendarData = [];
      
      for (let day = 1; day <= 30; day++) {
        const postType = postTypes[day % postTypes.length];
        calendarData.push({
          day,
          postType: postType.name,
          copyHook: postType.hooks[Math.floor(Math.random() * postType.hooks.length)],
          templateId: `template_${day}_${Date.now()}`
        });
      }
      
      resolve({
        id: `calendar_${Date.now()}`,
        brandKitId: brandKit.id,
        industry,
        calendarData,
        createdAt: new Date().toISOString()
      });
    }, 2000);
  });
}

function getIndustryPostTypes(industry) {
  const baseTypes = [
    {
      name: 'Monday Motivation',
      hooks: [
        'Start your week with intention and purpose',
        'Monday mindset: What will you accomplish this week?',
        'Transform Monday blues into Monday momentum'
      ]
    },
    {
      name: 'Tip Tuesday',
      hooks: [
        'Pro tip that will save you hours this week',
        'Quick hack for better productivity',
        'Simple strategy that changed everything'
      ]
    },
    {
      name: 'Behind the Scenes',
      hooks: [
        'What really happens when nobody is watching',
        'The real story behind our success',
        'Unfiltered look at our daily process'
      ]
    },
    {
      name: 'Feature Friday',
      hooks: [
        'Spotlight on our favorite feature',
        'Why this tool is a game-changer',
        'Feature deep-dive you need to see'
      ]
    }
  ];
  
  // Add industry-specific post types
  const industrySpecific = {
    'SaaS': [
      {
        name: 'Product Update',
        hooks: [
          'New feature alert: This will change how you work',
          'Based on your feedback, we built this',
          'The update you\'ve been waiting for is here'
        ]
      }
    ],
    'E-commerce': [
      {
        name: 'Product Spotlight',
        hooks: [
          'Customer favorite: Why this product sells out',
          'The story behind our bestseller',
          'Limited time: Get this before it\'s gone'
        ]
      }
    ],
    'Coaching': [
      {
        name: 'Client Success',
        hooks: [
          'How Sarah transformed her business in 90 days',
          'Real results from real people',
          'This client breakthrough gave me chills'
        ]
      }
    ]
  };
  
  return [...baseTypes, ...(industrySpecific[industry] || [])];
}