export const pricingRules = {

  questions: [

    {
      id: "canCall",
      question: "Are you able to make and receive calls?",
      type: "boolean",
      deduction: 4000
    },

    {
      id: "touchWorking",
      question: "Is your device touch screen working properly?",
      type: "boolean",
      deduction: 3500
    },

    {
      id: "originalScreen",
      question: "Is your phone's screen original?",
      type: "boolean",
      deduction: 2500
    }

  ],

  screenDefects: [

    { label:"Broken/Scratch on screen", deduction:2000 },
    { label:"Dead pixels / discoloration", deduction:2500 },
    { label:"Device panel broken", deduction:1800 }

  ],

  bodyDefects: [

    { label:"Scratch/Dent on body", deduction:1200 }

  ],

  functionalIssues: [

    { label:"Front Camera not working", deduction:1500 },
    { label:"Back Camera not working", deduction:2000 },
    { label:"Speaker faulty", deduction:800 },
    { label:"Microphone not working", deduction:900 },
    { label:"Charging port not working", deduction:1800 },
    { label:"Battery health < 80%", deduction:2500 },
    { label:"Battery health 80-85%", deduction:1200 }

  ],

  accessoriesBonus: [

    { label:"Original Charger", bonus:500 },
    { label:"Original Box", bonus:300 }

  ]

};
