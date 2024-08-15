module.exports = {
  params: {
    net: undefined,
    size: 0.6,
    drill: 0.3
  },
  body: (p) => {
    return `
      (via 
        (at ${p.xy})
        (size ${p.size}) (drill ${p.drill}) (layers "F.Cu" "B.Cu")
        (net ${p.net.index})
      )
  `
  },
};
