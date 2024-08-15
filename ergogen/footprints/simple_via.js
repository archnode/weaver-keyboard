module.exports = {
  params: {
    net: undefined,
    size: 0.6,
    drill: 0.3,
    layer1: "F.Cu",
    layer2: "B.Cu",
  },
  body: (p) => `
      (via 
        ${p.at}
        (pad 1 thru_hole circle (at 0 0) (size 0.6 0.6) (drill 0.3) (layers *.Cu) (zone_connect 2) ${p.net})
        (net ${p.net})
      )
  `,
};
