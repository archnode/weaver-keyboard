// Copyright (c) 2024 archnode
//
// SPDX-License-Identifier: CC-BY-NC-SA-4.0
//
// To view a copy of this license, visit http://creativecommons.org/licenses/by-nc-sa/4.0/
//
// Authors: @archnode

module.exports = {
  params: {
    designator: "HDMI",
    side: "F",
    reversible: false,
    P1: { type: "net", value: "HDMI_1" },
    P2: { type: "net", value: "HDMI_2" },
    P3: { type: "net", value: "HDMI_3" },
    P4: { type: "net", value: "HDMI_4" },
    P5: { type: "net", value: "HDMI_5" },
    P6: { type: "net", value: "HDMI_6" },
    P7: { type: "net", value: "HDMI_7" },
    P8: { type: "net", value: "HDMI_8" },
    P9: { type: "net", value: "HDMI_9" },
    P10: { type: "net", value: "HDMI_10" },
    P11: { type: "net", value: "HDMI_11" },
    P12: { type: "net", value: "HDMI_12" },
    P13: { type: "net", value: "HDMI_13" },
    P14: { type: "net", value: "HDMI_14" },
    P15: { type: "net", value: "HDMI_15" },
    P16: { type: "net", value: "HDMI_16" },
    P17: { type: "net", value: "HDMI_17" },
    P18: { type: "net", value: "HDMI_18" },
    P19: { type: "net", value: "HDMI_19" },
  },
  body: (p) => {
    const base = `
    (footprint "HDMI_THT_2row_Vertical"
		(layer "${p.side}.Cu")
		${p.at}
			(property "Reference" "${p.ref}"
				(at 0 3 ${p.r})
				(layer "${p.side}.SilkS")
				${p.ref_hide}
				(effects (font (size 1 1) (thickness 0.15)))
			)
			(attr through_hole)
			(fp_line
				(start -0.25 7.5)
				(end -0.25 10.55)
				(stroke
					(width 0.1)
					(type solid)
				)
				(layer "Dwgs.User")
			)
			(fp_line
				(start 14.75 7.5)
				(end 14.75 10.55)
				(stroke
					(width 0.1)
					(type solid)
				)
				(layer "Dwgs.User")
			)
			(pad "1" thru_hole circle
				(at 2.75 -0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P1.str}
			)
			(pad "2" thru_hole circle
				(at 3.25 0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P2.str}
			)
			(pad "3" thru_hole circle
				(at 3.75 -0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P3.str}
			)
			(pad "4" thru_hole circle
				(at 4.25 0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P4.str}
			)
			(pad "5" thru_hole circle
				(at 4.75 -0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P5.str}
			)
			(pad "6" thru_hole circle
				(at 5.25 0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P6.str}
			)
			(pad "7" thru_hole circle
				(at 5.75 -0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P7.str}
			)
			(pad "8" thru_hole circle
				(at 6.25 0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P8.str}
			)
			(pad "9" thru_hole circle
				(at 6.75 -0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P9.str}
			)
			(pad "10" thru_hole circle
				(at 7.25 0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P10.str}
			)
			(pad "11" thru_hole circle
				(at 7.75 -0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P11.str}
			)
			(pad "12" thru_hole circle
				(at 8.25 0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P12.str}
			)
			(pad "13" thru_hole circle
				(at 8.75 -0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P13.str}
			)
			(pad "14" thru_hole circle
				(at 9.25 0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P14.str}
			)
			(pad "15" thru_hole circle
				(at 9.75 -0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P15.str}
			)
			(pad "16" thru_hole circle
				(at 10.25 0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P16.str}
			)
			(pad "17" thru_hole circle
				(at 10.75 -0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P17.str}
			)
			(pad "18" thru_hole circle
				(at 11.25 0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P18.str}
			)
			(pad "19" thru_hole circle
				(at 11.75 -0.375 90)
				(size 0.8 0.8)
				(drill 0.55)
				(layers "*.Cu" "*.Mask")
				${p.P19.str}
			)
			(pad "SH" thru_hole oval
				(at 0 0 ${p.r - 270})
				(size 3.3 1.5)
				(drill oval 2.7 0.9)
				(layers "*.Cu" "*.Mask")
			)
			(pad "SH" thru_hole oval
				(at 0 5.95 ${p.r - 270})
				(size 2.7 1.5)
				(drill oval 2.1 0.9)
				(layers "*.Cu" "*.Mask")
			)
			(pad "SH" thru_hole oval
				(at 14.5 0 ${p.r - 270})
				(size 3.3 1.5)
				(drill oval 2.7 0.9)
				(layers "*.Cu" "*.Mask")
			)
			(pad "SH" thru_hole oval
				(at 14.5 5.95 ${p.r - 270})
				(size 2.7 1.5)
				(drill oval 2.1 0.9)
				(layers "*.Cu" "*.Mask")
			)
		)
    `;

		return base;
  },
};
