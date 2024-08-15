module.exports = {
  params: {
    designator: "SKR",
    side: 'F',
    A: undefined,
    B: undefined,
    C: undefined,
    D: undefined,
    E: undefined,
    F: undefined,
  },
  body: (p) => {
    const base = `
      (footprint "SKRHA-boss" (version 20221018) (generator pcbnew)
  (layer "${p.side}.Cu")
  ${p.at}
  (property "Reference" "${p.ref}"
    (at 0 8.8 ${p.r})
    (layer "${p.side}.SilkS")
    ${p.ref_hide}
    (effects (font (size 1 1) (thickness 0.15)))
  )
  (fp_line (start -4.35 0.95) (end -4.35 -0.95)
    (stroke (width 0.12) (type solid)) (layer "Dwgs.User") (tstamp d63e09ee-82d9-4471-875f-acb55a7c48ac))
  (fp_line (start -4.35 0.95) (end -0.95 4.35)
    (stroke (width 0.12) (type solid)) (layer "Dwgs.User") (tstamp a4930ad3-2651-4557-8ff4-699805c90550))
  (fp_line (start -0.95 -4.35) (end -4.35 -0.95)
    (stroke (width 0.12) (type solid)) (layer "Dwgs.User") (tstamp 043cf5aa-5155-4e09-97cd-a36ee24ecf95))
  (fp_line (start 0.95 -4.35) (end -0.95 -4.35)
    (stroke (width 0.12) (type solid)) (layer "Dwgs.User") (tstamp 72c836ae-c6b0-4d4c-8cde-98a37be2aec9))
  (fp_line (start 0.95 4.35) (end -0.95 4.35)
    (stroke (width 0.12) (type solid)) (layer "Dwgs.User") (tstamp 968d0668-30fa-4c42-a386-b5028cf2a7a4))
  (fp_line (start 0.95 4.35) (end 4.35 0.95)
    (stroke (width 0.12) (type solid)) (layer "Dwgs.User") (tstamp a0579f04-99ae-4687-85a8-c135f08f55ff))
  (fp_line (start 4.35 -0.95) (end 0.95 -4.35)
    (stroke (width 0.12) (type solid)) (layer "Dwgs.User") (tstamp 9b94afd3-f054-40a9-b21a-8c6a2e001d83))
  (fp_line (start 4.35 0.95) (end 4.35 -0.95)
    (stroke (width 0.12) (type solid)) (layer "Dwgs.User") (tstamp a99a615b-c6eb-4447-822b-09f7ba0473d5))
  (fp_line (start -1 0.5) (end -1 -0.5)
    (stroke (width 0.12) (type solid)) (layer "Cmts.User") (tstamp 8d57ff9b-ebb2-46f4-8c11-90fce8f34a4e))
  (fp_line (start -0.5 -1) (end 0.5 -1)
    (stroke (width 0.12) (type solid)) (layer "Cmts.User") (tstamp 941f7950-52c6-4d01-a7f4-8a826b165edc))
  (fp_line (start 0.5 1) (end -0.5 1)
    (stroke (width 0.12) (type solid)) (layer "Cmts.User") (tstamp cdc852d1-fdd0-44b9-9163-aeed231f5b66))
  (fp_line (start 1 0.5) (end 1 -0.5)
    (stroke (width 0.12) (type solid)) (layer "Cmts.User") (tstamp dca2815e-1d81-43de-990b-e0640ae02a55))
  (fp_arc (start -1 -0.5) (mid -0.853553 -0.853553) (end -0.5 -1)
    (stroke (width 0.12) (type solid)) (layer "Cmts.User") (tstamp 9854d56f-885f-415f-b303-44eebbafadb8))
  (fp_arc (start -0.5 1) (mid -0.853553 0.853553) (end -1 0.5)
    (stroke (width 0.12) (type solid)) (layer "Cmts.User") (tstamp 4bbffdc5-3954-4ff9-b30f-61ee68e16651))
  (fp_arc (start 0.5 -1) (mid 0.853553 -0.853553) (end 1 -0.5)
    (stroke (width 0.12) (type solid)) (layer "Cmts.User") (tstamp 162d5a48-1a81-4cb8-aca8-c1644862d7ff))
  (fp_arc (start 1 0.5) (mid 0.853553 0.853553) (end 0.5 1)
    (stroke (width 0.12) (type solid)) (layer "Cmts.User") (tstamp 813e6d50-c08e-4d96-bc51-28f92a1cdc56))
  (fp_circle (center 0 0) (end 1.5 0)
    (stroke (width 0.12) (type solid)) (fill none) (layer "Cmts.User") (tstamp 42e788d0-0040-4215-a200-6bc507330cd4))
  (fp_rect (start 4.6 4.6) (end -4.6 -4.6)
    (stroke (width 0.12) (type default)) (fill none) (layer "${p.side}.CrtYd") (tstamp 971325ca-d13b-4001-a5ff-9dec6d3316fe))
  (pad "" smd rect (at -2.863782 2.863782 315) (size 2 1.8) (layers "${p.side}.Cu" "${p.side}.Paste" "${p.side}.Mask") (tstamp 77d6f75f-42ce-4779-8608-e7016396302e))
  (pad "" np_thru_hole circle (at -1.343503 1.343503 315) (size 1.05 1.05) (drill 1.05) (layers "*.Mask") (tstamp 796ab898-d2fe-4bf9-a9a4-426540fa21b8))
  (pad "" np_thru_hole circle (at 1.343503 -1.343503 315) (size 0.75 0.75) (drill 0.75) (layers "*.Mask") (tstamp c17fef39-e932-4e39-bf44-41c1d0c08e68))
  (pad "" smd rect (at 2.863782 -2.863782 315) (size 2 1.8) (layers "${p.side}.Cu" "${p.side}.Paste" "${p.side}.Mask") (tstamp ea315f62-a3fe-4896-862b-4eacd28cd3b9))
  (pad "1" smd rect (at -1.52028 -3.535534 315) (size 1.35 1) (layers "${p.side}.Cu" "${p.side}.Paste" "${p.side}.Mask") ${p.A.str})
  (pad "2" smd rect (at -2.527907 -2.527907 315) (size 1.35 1) (layers "${p.side}.Cu" "${p.side}.Paste" "${p.side}.Mask") ${p.B.str})
  (pad "3" smd rect (at -3.535534 -1.52028 315) (size 1.35 1) (layers "${p.side}.Cu" "${p.side}.Paste" "${p.side}.Mask") ${p.C.str})
  (pad "4" smd rect (at 3.535534 1.52028 315) (size 1.35 1) (layers "${p.side}.Cu" "${p.side}.Paste" "${p.side}.Mask") ${p.D.str})
  (pad "5" smd rect (at 2.527907 2.527907 315) (size 1.35 1) (layers "${p.side}.Cu" "${p.side}.Paste" "${p.side}.Mask") ${p.E.str})
  (pad "6" smd rect (at 1.52028 3.535534 315) (size 1.35 1) (layers "${p.side}.Cu" "${p.side}.Paste" "${p.side}.Mask") ${p.F.str})
)
    `;
    return base;
  },
};
