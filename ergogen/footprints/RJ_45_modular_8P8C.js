module.exports = {
  params: {
    designator: 'RJ_45_8P8C',
    reverse: false,
    reversible: false,
    NP8: {type: 'net', value: 'NP8'},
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
    const primary_side = !p.reverse ? "F" : "B";
    const secondary_side = p.reverse ? "F" : "B";
    const primary_justify = p.reverse ? '(justify mirror)' : '';
    const secondary_justify = !p.reverse ? '(justify mirror)' : '';
    
    return `
      (footprint "J_modular_8P8C_low_profile_amp_5555164-1--modified"
        ${p.at /* parametric position */}
        ${'' /* footprint reference */}
       	(descr "8P8C Modular Jack, Low-Profile. TYCO/AMP 5555164-1 (no panel stops). TYCO/AMP 5555162-1 (with panel stops)")
       	(property "Reference" "REF**"
        		(at 0 10.795 ${p.rot})
        		(layer "${primary_side}.SilkS")
        		(uuid "d31bc19a-7d94-417a-ba46-aba295e6942b")
        		(effects
       			(font (size 0.64 0.64) (thickness 0.15))
        		)
       	)
       	(property "Value" "J_modular_8P8C_low_profile_amp_5555164-1"
        		(at 0 11.43 0)
        		(layer "${primary_side}.Fab")
        		(hide yes)
        		(uuid "620d4821-0da9-40de-be3d-050ca1917e3c")
        		(effects
       			(font (size 0.64 0.64) (thickness 0.15))
        		)
       	)
       	(property "Datasheet" ""
        		(at 0 0 0)
        		(layer "${primary_side}.Fab")
        		(hide yes)
        		(uuid "6fe852bd-f636-402c-b44e-40407bac80a8")
        		(effects
       			(font (size 1.27 1.27) (thickness 0.15))
        		)
       	)
       	(property "Description" ""
        		(at 0 0 0)
        		(layer "${primary_side}.Fab")
        		(hide yes)
        		(uuid "b09f401e-b548-40f7-ad42-4d54e16d4733")
        		(effects
       			(font (size 1.27 1.27) (thickness 0.15))
        		)
       	)
       	(attr through_hole exclude_from_pos_files)
       	(fp_line
        		(start -7.62 -1.8)
        		(end -7.62 10.16)
        		(stroke (width 0.15) (type solid))
        		(layer "${primary_side}.SilkS")
        		(uuid "002d8082-6cbf-4bc9-9c19-118e4eb68be9")
       	)
       	(fp_line
        		(start -7.62 10.16)
        		(end 7.62 10.16)
        		(stroke (width 0.15) (type solid))
        		(layer "${primary_side}.SilkS")
        		(uuid "fc2e4233-9cd3-4bbe-bb7e-c0c5249d6b8c")
       	)
       	(fp_line
        		(start 7.62 10.16)
        		(end 7.62 -1.8)
        		(stroke (width 0.15) (type solid))
        		(layer "${primary_side}.SilkS")
        		(uuid "e8f46169-76a7-47ed-9038-c61888c61013")
       	)
        ${p.reversible ? `
         	(fp_line
          		(start -8.889729 10.160077)
          		(end -8.889729 -1.799923)
          		(stroke (width 0.15) (type solid))
          		(layer "${secondary_side}.SilkS")
          		(uuid "a2e7c4a6-d94a-4a74-9976-d1b7aacf84e5")
         	)
         	(fp_line
          		(start 6.350271 -1.799923)
          		(end 6.350271 10.160077)
          		(stroke (width 0.15) (type solid))
          		(layer "${secondary_side}.SilkS")
          		(uuid "b7ec56d3-516b-480e-9978-0672b4a38889")
         	)
         	(fp_line
          		(start 6.350271 10.160077)
          		(end -8.889729 10.160077)
          		(stroke (width 0.15) (type solid))
          		(layer "${secondary_side}.SilkS")
          		(uuid "f9f32a32-744d-491c-8b85-5d118bc93e94")
         	)
         	(fp_line
          		(start -1.269729 -8.254923)
          		(end -1.269729 -6.984923)
          		(stroke (width 0.15) (type solid))
          		(layer "Dwgs.User")
          		(uuid "15103745-2a64-4e43-b810-ecd399f8ec52")
         	)
         	(fp_line
          		(start -8.889729 -8.254923)
          		(end -1.269729 -8.254923)
          		(stroke (width 0.15) (type solid))
          		(layer "Dwgs.User")
          		(uuid "9419e40d-adc9-4b5c-962f-5978b26e7d7d")
         	)
         	(fp_line
          		(start -8.889729 -6.349923)
          		(end -8.889729 -8.254923)
          		(stroke (width 0.15) (type solid))
          		(layer "Dwgs.User")
          		(uuid "60b3c8eb-0509-41d9-aafc-79f017fbee18")
         	)
         	(fp_line
          		(start -8.889729 -3.809923)
          		(end -8.889729 -6.349923)
          		(stroke (width 0.15) (type solid))
          		(layer "Dwgs.User")
          		(uuid "2101e4a6-c46b-48d4-bcc8-2c9089b4480d")
         	)
         	(fp_line
          		(start 6.350271 -8.254923)
          		(end 6.350271 -6.349923)
          		(stroke (width 0.15) (type solid))
          		(layer "Dwgs.User")
          		(uuid "0686d646-41a5-40ce-bb96-24cc2afb61cb")
         	)
         	(fp_line
          		(start 6.350271 -6.349923)
          		(end 6.350271 -3.809923)
          		(stroke (width 0.15) (type solid))
          		(layer "Dwgs.User")
          		(uuid "bca07e24-97ff-45d5-8f52-e50098b77f1e")
         	)
        ` : ''}
       	(fp_line
        		(start -7.62 -8.255)
        		(end -7.62 -6.35)
        		(stroke (width 0.15) (type solid))
        		(layer "Dwgs.User")
        		(uuid "79bb51f4-9071-4806-9597-67a1f0aed4da")
       	)
       	(fp_line
        		(start -7.62 -6.35)
        		(end -7.62 -3.81)
        		(stroke (width 0.15) (type solid))
        		(layer "Dwgs.User")
        		(uuid "c1f7fe3d-a589-4023-a50d-16a467fc6b58")
       	)
       	(fp_line
        		(start -1.269729 -8.254923)
        		(end 6.350271 -8.254923)
        		(stroke (width 0.15) (type solid))
        		(layer "Dwgs.User")
        		(uuid "3419ab4f-ad97-412f-9a2b-2563f12c5eb6")
       	)
       	(fp_line
        		(start 0 -8.255)
        		(end -7.62 -8.255)
        		(stroke (width 0.15) (type solid))
        		(layer "Dwgs.User")
        		(uuid "a56ea71f-d26e-41fb-b221-0c299140767f")
       	)
       	(fp_line
        		(start 0 -8.255)
        		(end 0 -6.985)
        		(stroke (width 0.15) (type solid))
        		(layer "Dwgs.User")
        		(uuid "4572e0a8-82f1-4231-89b2-ca22fa1437ae")
       	)
       	(fp_line
        		(start 7.62 -8.255)
        		(end 0 -8.255)
        		(stroke (width 0.15) (type solid))
        		(layer "Dwgs.User")
        		(uuid "992f1387-8043-44d1-932d-e0fba4ffedb2")
       	)
       	(fp_line
        		(start 7.62 -6.35)
        		(end 7.62 -8.255)
        		(stroke (width 0.15) (type solid))
        		(layer "Dwgs.User")
        		(uuid "61ef712b-57f5-418c-a856-b42160540d26")
       	)
       	(fp_line
        		(start 7.62 -3.81)
        		(end 7.62 -6.35)
        		(stroke (width 0.15) (type solid))
        		(layer "Dwgs.User")
        		(uuid "e7d358a6-f8fc-490a-9a56-b2394605d064")
       	)
        ${p.reversible ? `
         	(fp_text user "${p.designator}"
          		(at -0.918614 1.414566 0)
          		(layer "${secondary_side}.Fab")
          		(uuid "9318680e-e686-4456-8c43-2bf803792ed5")
          		(effects
                ${secondary_justify}
         			  (font (size 0.5 0.5) (thickness 0.1))
          		)
         	)
        ` : ''}
       	(fp_text user "${p.designator}"
        		(at 0.391115 0.505511 0)
        		(layer "${primary_side}.Fab")
            
        		(uuid "12df953c-3ed8-4cec-848f-52447425ff7b")
        		(effects
              ${primary_justify}
           	  (font (size 0.5 0.5) (thickness 0.1))
        		)
       	)
       	(pad "" thru_hole circle
        		(at -7.75 -3.05)
        		(size 2 2)
        		(drill 1.6)
        		(layers "*.Cu" "*.Mask")
        		(remove_unused_layers no)
        		(uuid "ee4d36e3-fab0-4616-8019-5fd956508fcc")
       	)
       	(pad "" np_thru_hole circle
        		(at -5.715 0)
        		(size 3.0 3.0)
        		(drill 3.0)
        		(layers "F&B.Cu" "*.Mask")
        		(uuid "9d6aa077-a0a7-47f0-acff-f3e43cdfa84f")
       	)
       	(pad "" np_thru_hole circle
        		(at 5.715 0)
        		(size 3.0 3.0)
        		(drill 3.0)
        		(layers "F&B.Cu" "*.Mask")
        		(uuid "36304542-5689-4944-aebf-e3fb96bfcbb2")
       	)
       	(pad "" thru_hole circle
        		(at 7.75 -3.05)
        		(size 2 2)
        		(drill 1.6)
        		(layers "*.Cu" "*.Mask")
        		(remove_unused_layers no)
        		(uuid "eac142ca-5778-4054-bbaf-e225ab7e2b6f")
       	)
        
        ${p.reversible ? `
         	(pad "" thru_hole circle
          		(at -9.019729 -3.049923)
          		(size 2 2)
          		(drill 1.6)
          		(layers "*.Cu" "*.Mask")
          		(remove_unused_layers no)
          		(uuid "b8bd4b08-31dc-47a6-ae3f-ef0a0cb33e1f")
         	)
         	(pad "" np_thru_hole circle
          		(at -6.984729 0.000077)
          		(size 3.0 3.0)
          		(drill 3.0)
          		(layers "F&B.Cu" "*.Mask")
          		(uuid "5563e6cb-f47f-4da7-a04c-4bc8e944a0f4")
         	)
         	(pad "" np_thru_hole circle
          		(at 4.445271 0.000077)
          		(size 3.0 3.0)
          		(drill 3.0)
          		(layers "F&B.Cu" "*.Mask")
          		(uuid "9fbd7228-8d25-42cb-970c-a398be21e512")
         	)
         	(pad "" thru_hole circle
          		(at 6.480271 -3.049923)
          		(size 2 2)
          		(drill 1.6)
          		(layers "*.Cu" "*.Mask")
          		(remove_unused_layers no)
          		(uuid "86bc782a-91e6-4b94-9f89-3a5800b7b7c3")
         	)
        ` : ''}
        
        ${p.reverse ? pins('', '-') : pins('-', '')}
      
      )
    `;
    
    function pins(def_neg, def_pos) {
      let output = `
       	(pad "1" thru_hole rect
      		(at ${def_pos}4.445 6.35 ${p.rot})
      		(size 1.524 1.524)
      		(drill 0.9)
      		(layers "*.Cu" "*.Mask")
          ${p.NP0.str}
       	)
       	(pad "2" thru_hole circle
      		(at ${def_pos}3.175 8.89 ${p.rot})
      		(size 1.524 1.524)
      		(drill 0.9)
      		(layers "*.Cu" "*.Mask")
            ${p.NP1.str}
       	)
       	(pad "3" thru_hole circle
      		(at ${def_pos}1.905 6.35 ${p.rot})
      		(size 1.524 1.524)
      		(drill 0.9)
      		(layers "*.Cu" "*.Mask")
            ${p.NP2.str}
       	)
       	(pad "4" thru_hole circle
      		(at ${def_pos}0.635 8.89 ${p.rot})
      		(size 1.524 1.524)
      		(drill 0.9)
      		(layers "*.Cu" "*.Mask")
          ${p.NP3.str}
       	)
       	(pad "5" thru_hole circle
      		(at ${def_neg}0.635 6.35 ${p.rot})
      		(size 1.524 1.524)
      		(drill 0.9)
      		(layers "*.Cu" "*.Mask")
          ${p.NP4.str}
       	)
       	(pad "6" thru_hole circle
      		(at ${def_neg}1.905 8.89 ${p.rot})
      		(size 1.524 1.524)
      		(drill 0.9)
      		(layers "*.Cu" "*.Mask")
          ${p.NP5.str}
       	)
       	(pad "7" thru_hole circle
      		(at ${def_neg}3.175 6.35 ${p.rot})
      		(size 1.524 1.524)
      		(drill 0.9)
      		(layers "*.Cu" "*.Mask")
          ${p.NP6.str}
       	)
       	(pad "8" thru_hole circle
      		(at ${def_neg}4.445 8.89 ${p.rot})
      		(size 1.524 1.524)
      		(drill 0.9)
      		(layers "*.Cu" "*.Mask")
          ${p.NP7.str}
       	)
      `;
      // Add pad to make reversible
      if (p.reversible) {
        output += `
       	(pad "9" thru_hole rect
      		(at ${def_neg}5.714729 6.350077 ${p.rot})
      		(size 1.524 1.524)
      		(drill 0.9)
      		(layers "*.Cu" "*.Mask")
          ${p.NP8.str}
       	)
        `;
      }
      
      return output;
    }
  }
  
}