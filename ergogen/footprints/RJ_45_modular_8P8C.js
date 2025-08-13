module.exports = {
  params: {
    designator: 'RJ_45_8P8C',
    side: 'F',
    reverse: false,
    NP7: {type: 'net', value: 'NP7'},
    NP6: {type: 'net', value: 'NP6'},
    NP5: {type: 'net', value: 'NP5'},
    NP4: {type: 'net', value: 'NP4'},
    NP3: {type: 'net', value: 'NP3'},
    NP2: {type: 'net', value: 'NP2'},
    NP1: {type: 'net', value: 'NP1'},
    NP0: {type: 'net', value: 'NP0'}
  },
  body: p => {
    const standard = `
      (footprint "J_modular_8P8C_low_profile_amp_5555164-1" (version 20221018) (generator pcbnew)
        ${p.at /* parametric position */}
        ${'' /* footprint reference */}
        (descr "8P8C Modular Jack, Low-Profile. TYCO/AMP 5555164-1 (no panel stops). TYCO/AMP 5555162-1 (with panel stops)")
        (attr through_hole exclude_from_pos_files)
        (fp_text value "J_modular_8P8C_low_profile_amp_5555164-1" (at 0 11.43) (layer "F.Fab") hide
            (effects (font (size 0.64 0.64) (thickness 0.15)))
          (tstamp 0a2b595f-f4f8-4341-9ca8-24e6ab2e4271)
        )
        (fp_text user "${p.designator}" (at 0.391115 0.505511) (layer "F.Fab")
            (effects (font (size 0.5 0.5) (thickness 0.1)))
          (tstamp 12df953c-3ed8-4cec-848f-52447425ff7b)
        )
        (fp_line (start -7.62 -3.81) (end -7.62 10.16)
          (stroke (width 0.15) (type solid)) (layer "F.SilkS") (tstamp 002d8082-6cbf-4bc9-9c19-118e4eb68be9))
        (fp_line (start -7.62 10.16) (end 7.62 10.16)
          (stroke (width 0.15) (type solid)) (layer "F.SilkS") (tstamp fc2e4233-9cd3-4bbe-bb7e-c0c5249d6b8c))
        (fp_line (start 7.62 10.16) (end 7.62 -3.81)
          (stroke (width 0.15) (type solid)) (layer "F.SilkS") (tstamp e8f46169-76a7-47ed-9038-c61888c61013))
        (fp_line (start -8.89 -5.715) (end -8.89 -4.445)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp 4399039a-4899-4d91-9660-36a2a9ee9044))
        (fp_line (start -8.89 -5.715) (end -8.255 -5.715)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp 90c87158-ff6e-45a3-86cf-b106f11c01c3))
        (fp_line (start -8.89 -4.445) (end -8.255 -4.445)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp 989147a8-0133-4ff3-a669-01b90cd3f2a3))
        (fp_line (start -7.62 -8.255) (end -7.62 -6.35)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp 79bb51f4-9071-4806-9597-67a1f0aed4da))
        (fp_line (start -7.62 -6.35) (end -7.62 -3.81)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp c1f7fe3d-a589-4023-a50d-16a467fc6b58))
        (fp_line (start -7.62 -6.35) (end -6.35 -6.35)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp 13b12612-d708-4686-a3e2-9b50985a761d))
        (fp_line (start -7.62 -3.81) (end -6.35 -3.81)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp 24c7c208-311a-4ec6-8382-fea31da867d9))
        (fp_line (start 0 -8.255) (end -7.62 -8.255)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp a56ea71f-d26e-41fb-b221-0c299140767f))
        (fp_line (start 0 -8.255) (end 0 -6.985)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp 4572e0a8-82f1-4231-89b2-ca22fa1437ae))
        (fp_line (start 7.62 -8.255) (end 0 -8.255)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp 992f1387-8043-44d1-932d-e0fba4ffedb2))
        (fp_line (start 7.62 -6.35) (end 6.35 -6.35)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp b34cf376-0eaa-4eea-8d28-178182fedf5c))
        (fp_line (start 7.62 -6.35) (end 7.62 -8.255)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp 61ef712b-57f5-418c-a856-b42160540d26))
        (fp_line (start 7.62 -3.81) (end 6.35 -3.81)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp 0fb383dd-46b6-4356-afaf-cb013e803ecb))
        (fp_line (start 7.62 -3.81) (end 7.62 -6.35)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp e7d358a6-f8fc-490a-9a56-b2394605d064))
        (fp_line (start 8.255 -5.715) (end 8.89 -5.715)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp d59436d6-cf5e-4d9c-aa3f-6db0d7583ccf))
        (fp_line (start 8.255 -4.445) (end 8.89 -4.445)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp 3a3ec489-1b5f-43e2-92f3-63c4182059c3))
        (fp_line (start 8.89 -5.715) (end 8.89 -4.445)
          (stroke (width 0.15) (type solid)) (layer "Dwgs.User") (tstamp fc11ded9-14af-4f1f-8ee6-2d26a5c31e8c))
        (fp_rect (start -7.5 -8.25) (end 7.5 10.25)
          (stroke (width 0.1) (type solid)) (fill none) (layer "F.Fab") (tstamp 7d73ee0f-499a-45fe-bc8b-f81a4fd9209b))
        (pad "1" np_thru_hole circle (at -5.715 0) (size 3.2 3.2) (drill 3.2) (layers "*.Cu" "*.Mask"))
        (pad "2" np_thru_hole circle (at 5.715 0) (size 3.2 3.2) (drill 3.2) (layers "*.Cu" "*.Mask"))
    `
    function pins(def_neg, def_pos) {
      return `
        (pad "1" thru_hole rect (at ${def_pos}4.445 6.35 ${p.rot}) (size 1.524 1.524) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.NP0.str})
        (pad "2" thru_hole circle (at ${def_pos}3.175 8.89 ${p.rot}) (size 1.524 1.524) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.NP1.str})
        (pad "3" thru_hole circle (at ${def_pos}1.905 6.35 ${p.rot}) (size 1.524 1.524) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.NP2.str})
        (pad "4" thru_hole circle (at ${def_pos}0.635 8.89 ${p.rot}) (size 1.524 1.524) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.NP3.str})
        (pad "5" thru_hole circle (at ${def_neg}0.635 6.35 ${p.rot}) (size 1.524 1.524) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.NP4.str})
        (pad "6" thru_hole circle (at ${def_neg}1.905 8.89 ${p.rot}) (size 1.524 1.524) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.NP5.str})
        (pad "7" thru_hole circle (at ${def_neg}3.175 6.35 ${p.rot}) (size 1.524 1.524) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.NP6.str})
        (pad "8" thru_hole circle (at ${def_neg}4.445 8.89 ${p.rot}) (size 1.524 1.524) (drill 0.9) (layers "*.Cu" "*.Mask") ${p.NP7.str})
      `
    }
    if (p.reverse) {
      return `
        ${standard}
        ${pins('', '-')}
        )
        `
    } else {
      return `
        ${standard}
        ${pins('-', '')}
        )
        `
    }
  }
  
}