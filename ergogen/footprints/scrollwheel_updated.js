// Panasonic EVQWGD001 horizontal rotary encoder
//
// Slight changes to the original footprint from ergogen.
//
//   __________________
//  (f) (t)         | |
//  | (1)           | |
//  | (2)           | |
//  | (3)           | |
//  | (4)           | |
//  |_( )___________|_|
//
// Nets
//    from: corresponds to switch pin 1 (for button presses)
//    to: corresponds to switch pin 2 (for button presses)
//    A: corresponds to pin 1 (for rotary)
//    B: corresponds to pin 2 (for rotary, should be GND)
//    C: corresponds to pin 3 (for rotary)
//    D: corresponds to pin 4 (for rotary, unused)
// Params
//    reverse: default is false
//      if true, will flip the footprint such that the pcb can be reversible

module.exports = {
  params: {
    designator: "S",
    reverse: false,
    from: undefined,
    to: undefined,
    A: undefined,
    B: undefined,
    C: undefined,
    D: undefined,
  },
  body: (p) => {
    const standard = `
      (module RollerEncoder_Panasonic_EVQWGD001 (layer F.Cu) (tedit 6040A10C)
      ${p.at /* parametric position */}   
      
      ${"" /* corner marks */}
      (fp_line (start -8.4 -6.4) (end 8.4 -6.4) (layer F.SilkS) (width 0.12))
      (fp_line (start 8.4 -6.4) (end 8.4 7.4) (layer F.SilkS) (width 0.12))
      (fp_line (start 8.4 7.4) (end -8.4 7.4) (layer F.SilkS) (width 0.12))
      (fp_line (start -8.4 7.4) (end -8.4 -6.4) (layer F.SilkS) (width 0.12))

      (fp_line (start -8.4 6.4) (end 8.4 6.4) (layer B.SilkS) (width 0.12))
      (fp_line (start 8.4 6.4) (end 8.4 -7.4) (layer B.SilkS) (width 0.12))
      (fp_line (start 8.4 -7.4) (end -8.4 -7.4) (layer B.SilkS) (width 0.12))
      (fp_line (start -8.4 -7.4) (end -8.4 6.4) (layer B.SilkS) (width 0.12))
    `;
    function pins(def_neg, def_pos, reverse) {
      let pins = `
        ${"" /* edge cuts */}
        (fp_line (start ${def_pos}9.8 7.3) (end ${def_pos}9.8 -7.3) (layer Edge.Cuts) (width 0.15))
        (fp_line (start ${def_pos}7.4 -7.3) (end ${def_pos}7.4 7.3) (layer Edge.Cuts) (width 0.15))
        (fp_line (start ${def_pos}9.5 -7.6) (end ${def_pos}7.7 -7.6) (layer Edge.Cuts) (width 0.15))
        (fp_line (start ${def_pos}7.7 7.6) (end ${def_pos}9.5 7.6) (layer Edge.Cuts) (width 0.15))

        (fp_arc (start ${def_pos}7.4 -7.3) (mid ${def_pos}7.487868 -7.512132) (end ${def_pos}7.7 -7.6)
          (stroke (width 0.15) (type solid)) (layer "Edge.Cuts")(uuid "13a18c5b-d79f-4079-adf1-7b297e7800f6"))
        (fp_arc (start ${def_pos}7.7 7.6) (mid ${def_pos}7.487868 7.512132) (end ${def_pos}7.4 7.3)
          (stroke (width 0.15) (type solid)) (layer "Edge.Cuts")(uuid "709b3105-79cf-437b-bca6-497a3f4c921d"))
        (fp_arc (start ${def_pos}9.5 -7.6) (mid ${def_pos}9.712132 -7.512132) (end ${def_pos}9.8 -7.3)
          (stroke (width 0.15) (type solid)) (layer "Edge.Cuts")(uuid "4d5b7ee7-4c18-4d6f-9fd7-2f72997f8d55"))
        (fp_arc (start ${def_pos}9.8 7.3) (mid ${def_pos}9.712132 7.512132) (end ${def_pos}9.5 7.6)
          (stroke (width 0.15) (type solid)) (layer "Edge.Cuts")(uuid "10249e58-bf5f-4c93-9159-4e2bfecf69cf"))

        ${"" /* pins */}
        (pad S1 thru_hole circle (at ${def_neg}6.85 -6.2 ${
        p.rot
      }) (size 1.6 1.6) (drill 0.9) (layers *.Cu *.Mask) ${p.from.str})
        (pad S2 thru_hole circle (at ${def_neg}5 -6.2 ${
        p.rot
      }) (size 1.6 1.6) (drill 0.9) (layers *.Cu *.Mask) ${p.to.str})
        (pad A thru_hole circle (at ${def_neg}5.625 -3.81 ${
        p.rot
      }) (size 1.6 1.6) (drill 0.9) (layers *.Cu *.Mask) ${p.A.str})
        (pad B thru_hole circle (at ${def_neg}5.625 -1.27 ${
        p.rot
      }) (size 1.6 1.6) (drill 0.9) (layers *.Cu *.Mask) ${p.B.str})
        (pad C thru_hole circle (at ${def_neg}5.625 1.27 ${
        p.rot
      }) (size 1.6 1.6) (drill 0.9) (layers *.Cu *.Mask) ${p.C.str})
        (pad D thru_hole circle (at ${def_neg}5.625 3.81 ${
        p.rot
      }) (size 1.6 1.6) (drill 0.9) (layers *.Cu *.Mask) ${p.D.str})

      ${'' /* stabilizer */}
      (pad "" np_thru_hole circle (at ${def_neg}5.625 6.3 ${p.r}) (size 1.5 1.5) (drill 1.5) (layers *.Cu *.Mask))
      `;

      if (reverse) {
        pins += `
        ${"" /* mirror pins */}  
        (pad S1 thru_hole circle (at ${def_neg}6.85 6.2 ${
          p.rot
        }) (size 1.6 1.6) (drill 0.9) (layers *.Cu *.Mask) ${p.from.str})
        (pad S2 thru_hole circle (at ${def_neg}5 6.2 ${
          p.rot
        }) (size 1.6 1.6) (drill 0.9) (layers *.Cu *.Mask) ${p.to.str})
        `;
      }

      return pins;
    }
    if (p.reverse) {
      return `
      ${standard}
      ${pins("-", "")}
      ${pins("", "-")})
      `;
    } else {
      return `
      ${standard}
      ${pins("-", "")})
      `;
    }
  },
};
