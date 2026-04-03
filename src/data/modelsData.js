import { assets } from "../assets/assets";

export const modelsData = {
  // APPLE MODELS
  apple: [
    {
      id: "iphone-6",
      name: "Apple iPhone 6",
      slug: "iphone-6",
      brand: "apple",
      image: assets.iphone6,
      variants: [
        {
          value: "16gb",
          label: "16 GB",
          basePrice: 1800,
          maxDeduction: 800,
          demandBonus: 100
        },
        {
          value: "32gb",
          label: "32 GB",
          basePrice: 2000,
          maxDeduction: 900,
          demandBonus: 150
        },
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 2300,
          maxDeduction: 1000,
          demandBonus: 200
        },
        {
          value: "128gb",
          label: "128 GB",
          basePrice: 2600,
          maxDeduction: 1100,
          demandBonus: 250
        }
      ],
      pricingMeta: {
        screenRepairCost: 2500,
        batteryReplacementCost: 1500,
        bodyDamageCost: 1000,
        highDemand: false,
        minResaleValue: 800
      }
    },
    {
      id: "iphone-6-plus",
      name: "Apple iPhone 6 Plus",
      slug: "iphone-6-plus",
      brand: "apple",
      image: assets.iphone6plus,
      variants: [
        {
          value: "16gb",
          label: "16 GB",
          basePrice: 2200,
          maxDeduction: 1000,
          demandBonus: 150
        },
        {
          value: "32gb",
          label: "32 GB",
          basePrice: 2500,
          maxDeduction: 1100,
          demandBonus: 200
        },
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 2800,
          maxDeduction: 1200,
          demandBonus: 250
        },
        {
          value: "128gb",
          label: "128 GB",
          basePrice: 3200,
          maxDeduction: 1300,
          demandBonus: 300
        }
      ],
      pricingMeta: {
        screenRepairCost: 2800,
        batteryReplacementCost: 1600,
        bodyDamageCost: 1100,
        highDemand: false,
        minResaleValue: 1000
      }
    },
    {
      id: "iphone-6s",
      name: "Apple iPhone 6s",
      slug: "iphone-6s",
      brand: "apple",
      image: assets.iphone6s,
      variants: [
        {
          value: "16gb",
          label: "16 GB",
          basePrice: 2200,
          maxDeduction: 1000,
          demandBonus: 150
        },
        {
          value: "32gb",
          label: "32 GB",
          basePrice: 2500,
          maxDeduction: 1100,
          demandBonus: 200
        },
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 2800,
          maxDeduction: 1200,
          demandBonus: 250
        },
        {
          value: "128gb",
          label: "128 GB",
          basePrice: 3200,
          maxDeduction: 1300,
          demandBonus: 300
        }
      ],
      pricingMeta: {
        screenRepairCost: 2600,
        batteryReplacementCost: 1500,
        bodyDamageCost: 1000,
        highDemand: false,
        minResaleValue: 900
      }
    },
    {
      id: "iphone-6s-plus",
      name: "Apple iPhone 6s Plus",
      slug: "iphone-6s-plus",
      brand: "apple",
      image: assets.iphone6splus,
      variants: [
        {
          value: "16gb",
          label: "16 GB",
          basePrice: 2700,
          maxDeduction: 1100,
          demandBonus: 200
        },
        {
          value: "32gb",
          label: "32 GB",
          basePrice: 3000,
          maxDeduction: 1200,
          demandBonus: 250
        },
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 3400,
          maxDeduction: 1300,
          demandBonus: 300
        },
        {
          value: "128gb",
          label: "128 GB",
          basePrice: 3800,
          maxDeduction: 1400,
          demandBonus: 350
        }
      ],
      pricingMeta: {
        screenRepairCost: 2900,
        batteryReplacementCost: 1600,
        bodyDamageCost: 1100,
        highDemand: false,
        minResaleValue: 1200
      }
    },
    {
      id: "iphone-7",
      name: "Apple iPhone 7",
      slug: "iphone-7",
      brand: "apple",
      image: assets.iphone7,
      variants: [
        {
          value: "32gb",
          label: "32 GB",
          basePrice: 3500,
          maxDeduction: 1500,
          demandBonus: 250
        },
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 4000,
          maxDeduction: 1600,
          demandBonus: 300
        },
        {
          value: "128gb",
          label: "128 GB",
          basePrice: 4500,
          maxDeduction: 1700,
          demandBonus: 350
        },
        {
          value: "256gb",
          label: "256 GB",
          basePrice: 5000,
          maxDeduction: 1800,
          demandBonus: 400
        }
      ],
      pricingMeta: {
        screenRepairCost: 3000,
        batteryReplacementCost: 1800,
        bodyDamageCost: 1200,
        highDemand: false,
        minResaleValue: 1500
      }
    },
    {
      id: "iphone-7-plus",
      name: "Apple iPhone 7 Plus",
      slug: "iphone-7-plus",
      brand: "apple",
      image: assets.iphone7plus,
      variants: [
        {
          value: "32gb",
          label: "32 GB",
          basePrice: 4200,
          maxDeduction: 1600,
          demandBonus: 300
        },
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 4700,
          maxDeduction: 1700,
          demandBonus: 350
        },
        {
          value: "128gb",
          label: "128 GB",
          basePrice: 5200,
          maxDeduction: 1800,
          demandBonus: 400
        },
        {
          value: "256gb",
          label: "256 GB",
          basePrice: 5800,
          maxDeduction: 1900,
          demandBonus: 450
        }
      ],
      pricingMeta: {
        screenRepairCost: 3300,
        batteryReplacementCost: 1900,
        bodyDamageCost: 1300,
        highDemand: false,
        minResaleValue: 1800
      }
    },
    {
      id: "iphone-8",
      name: "Apple iPhone 8",
      slug: "iphone-8",
      brand: "apple",
      image: assets.iphone8,
      variants: [
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 5500,
          maxDeduction: 2000,
          demandBonus: 400
        },
        {
          value: "128gb",
          label: "128 GB",
          basePrice: 6200,
          maxDeduction: 2200,
          demandBonus: 450
        },
        {
          value: "256gb",
          label: "256 GB",
          basePrice: 7000,
          maxDeduction: 2400,
          demandBonus: 500
        }
      ],
      pricingMeta: {
        screenRepairCost: 3500,
        batteryReplacementCost: 2000,
        bodyDamageCost: 1400,
        highDemand: false,
        minResaleValue: 2200
      }
    },
    {
      id: "iphone-8-plus",
      name: "Apple iPhone 8 Plus",
      slug: "iphone-8-plus",
      brand: "apple",
      image: assets.iphone8plus,
      variants: [
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 6500,
          maxDeduction: 2200,
          demandBonus: 450
        },
        {
          value: "128gb",
          label: "128 GB",
          basePrice: 7300,
          maxDeduction: 2400,
          demandBonus: 500
        },
        {
          value: "256gb",
          label: "256 GB",
          basePrice: 8200,
          maxDeduction: 2600,
          demandBonus: 550
        }
      ],
      pricingMeta: {
        screenRepairCost: 3800,
        batteryReplacementCost: 2100,
        bodyDamageCost: 1500,
        highDemand: false,
        minResaleValue: 2500
      }
    },
    {
      id: "iphone-x",
      name: "Apple iPhone X",
      slug: "iphone-x",
      brand: "apple",
      image: assets.iphonex,
      variants: [
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 8500,
          maxDeduction: 3000,
          demandBonus: 600
        },
        {
          value: "256gb",
          label: "256 GB",
          basePrice: 10000,
          maxDeduction: 3500,
          demandBonus: 700
        }
      ],
      pricingMeta: {
        screenRepairCost: 6000,
        batteryReplacementCost: 2500,
        bodyDamageCost: 1800,
        highDemand: false,
        minResaleValue: 3500
      }
    },
    {
      id: "iphone-xr",
      name: "Apple iPhone XR",
      slug: "iphone-xr",
      brand: "apple",
      image: assets.iphonexr,
      variants: [
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 11000,
          maxDeduction: 4000,
          demandBonus: 800
        },
        {
          value: "128gb",
          label: "128 GB",
          basePrice: 12500,
          maxDeduction: 4500,
          demandBonus: 900
        },
        {
          value: "256gb",
          label: "256 GB",
          basePrice: 14500,
          maxDeduction: 5000,
          demandBonus: 1000
        }
      ],
      pricingMeta: {
        screenRepairCost: 6500,
        batteryReplacementCost: 2800,
        bodyDamageCost: 2000,
        highDemand: true,
        minResaleValue: 4500
      }
    },
    {
      id: "iphone-xs",
      name: "Apple iPhone XS",
      slug: "iphone-xs",
      brand: "apple",
      image: assets.iphonexs,
      variants: [
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 12000,
          maxDeduction: 4500,
          demandBonus: 900
        },
        {
          value: "256gb",
          label: "256 GB",
          basePrice: 14000,
          maxDeduction: 5000,
          demandBonus: 1000
        },
        {
          value: "512gb",
          label: "512 GB",
          basePrice: 16500,
          maxDeduction: 5500,
          demandBonus: 1100
        }
      ],
      pricingMeta: {
        screenRepairCost: 7000,
        batteryReplacementCost: 3000,
        bodyDamageCost: 2200,
        highDemand: false,
        minResaleValue: 5000
      }
    },
    {
      id: "iphone-xs-max",
      name: "Apple iPhone XS Max",
      slug: "iphone-xs-max",
      brand: "apple",
      image: assets.iphonexsmax,
      variants: [
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 13500,
          maxDeduction: 4800,
          demandBonus: 1000
        },
        {
          value: "256gb",
          label: "256 GB",
          basePrice: 15500,
          maxDeduction: 5300,
          demandBonus: 1100
        },
        {
          value: "512gb",
          label: "512 GB",
          basePrice: 18000,
          maxDeduction: 5800,
          demandBonus: 1200
        }
      ],
      pricingMeta: {
        screenRepairCost: 7500,
        batteryReplacementCost: 3200,
        bodyDamageCost: 2400,
        highDemand: false,
        minResaleValue: 5500
      }
    },
    {
      id: "iphone-11",
      name: "Apple iPhone 11",
      slug: "iphone-11",
      brand: "apple",
      image: assets.iphone11,
      variants: [
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 20000,
          maxDeduction: 8000,
          demandBonus: 1500
        },
        {
          value: "128gb",
          label: "128 GB",
          basePrice: 22500,
          maxDeduction: 9000,
          demandBonus: 1800
        },
        {
          value: "256gb",
          label: "256 GB",
          basePrice: 25500,
          maxDeduction: 10000,
          demandBonus: 2000
        }
      ],
      pricingMeta: {
        screenRepairCost: 8000,
        batteryReplacementCost: 3500,
        bodyDamageCost: 2500,
        highDemand: true,
        minResaleValue: 8000
      }
    },
    {
      id: "iphone-11-pro",
      name: "Apple iPhone 11 Pro",
      slug: "iphone-11-pro",
      brand: "apple",
      image: assets.iphone11pro,
      variants: [
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 28000,
          maxDeduction: 10000,
          demandBonus: 2000
        },
        {
          value: "256gb",
          label: "256 GB",
          basePrice: 32000,
          maxDeduction: 11000,
          demandBonus: 2200
        },
        {
          value: "512gb",
          label: "512 GB",
          basePrice: 37000,
          maxDeduction: 12000,
          demandBonus: 2500
        }
      ],
      pricingMeta: {
        screenRepairCost: 9000,
        batteryReplacementCost: 4000,
        bodyDamageCost: 2800,
        highDemand: true,
        minResaleValue: 10000
      }
    },
    {
      id: "iphone-11-pro-max",
      name: "Apple iPhone 11 Pro Max",
      slug: "iphone-11-pro-max",
      brand: "apple",
      image: assets.iphone11promax,
      variants: [
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 31000,
          maxDeduction: 11000,
          demandBonus: 2200
        },
        {
          value: "256gb",
          label: "256 GB",
          basePrice: 35000,
          maxDeduction: 12000,
          demandBonus: 2500
        },
        {
          value: "512gb",
          label: "512 GB",
          basePrice: 40000,
          maxDeduction: 13000,
          demandBonus: 2800
        }
      ],
      pricingMeta: {
        screenRepairCost: 10000,
        batteryReplacementCost: 4500,
        bodyDamageCost: 3000,
        highDemand: true,
        minResaleValue: 12000
      }
    },
    {
      id: "iphone-14",
      name: "Apple iPhone 14",
      slug: "iphone-14",
      brand: "apple",
      image: assets.iphone14blue,
      variants: [
        {
          value: "128gb",
          label: "128 GB",
          basePrice: 52000,
          maxDeduction: 15000,
          demandBonus: 3500
        },
        {
          value: "256gb",
          label: "256 GB",
          basePrice: 58000,
          maxDeduction: 16000,
          demandBonus: 4000
        },
        {
          value: "512gb",
          label: "512 GB",
          basePrice: 67000,
          maxDeduction: 17000,
          demandBonus: 4500
        }
      ],
      pricingMeta: {
        screenRepairCost: 15000,
        batteryReplacementCost: 6000,
        bodyDamageCost: 4000,
        highDemand: true,
        minResaleValue: 25000
      }
    },
    {
      id: "iphone-se-1st-gen",
      name: "Apple iPhone SE 1st Gen",
      slug: "iphone-se-1st-gen",
      brand: "apple",
      image: assets.iphonese1stgen,
      variants: [
        {
          value: "16gb",
          label: "16 GB",
          basePrice: 3000,
          maxDeduction: 1200,
          demandBonus: 200
        },
        {
          value: "32gb",
          label: "32 GB",
          basePrice: 3500,
          maxDeduction: 1300,
          demandBonus: 250
        },
        {
          value: "64gb",
          label: "64 GB",
          basePrice: 4000,
          maxDeduction: 1400,
          demandBonus: 300
        },
        {
          value: "128gb",
          label: "128 GB",
          basePrice: 4700,
          maxDeduction: 1500,
          demandBonus: 350
        }
      ],
      pricingMeta: {
        screenRepairCost: 2800,
        batteryReplacementCost: 1500,
        bodyDamageCost: 1000,
        highDemand: false,
        minResaleValue: 1200
      }
    }
  ]
};