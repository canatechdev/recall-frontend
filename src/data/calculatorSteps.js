export const calculatorSteps = [

  {
    id:1,
    type:"single", // YES / NO
    title:"Please answer a few questions about your device.",
    questions:[
      {
        id:"calls",
        text:"Are you able to make and receive calls?",
        options:["Yes","No"]
      },
      {
        id:"touch",
        text:"Is your device touch screen working properly?",
        options:["Yes","No"]
      }
    ]
  },

  {
    id:2,
    type:"card-multi", // damage cards
    title:"Select screen/body defects that are applicable!",
    options:[
      "Broken screen",
      "Dead pixels",
      "Body dents",
      "Device panel broken"
    ]
  },

  {
    id:3,
    type:"card-multi",
    title:"Do you have the following?",
    options:[
      "Original Charger",
      "Original Box"
    ]
  }

];
