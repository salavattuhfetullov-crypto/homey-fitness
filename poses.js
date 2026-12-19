// Side views on a shared mat. Far limbs are lighter than the near pair.
const poses = {
  "dead-bug": [[82,99],[105,96],[170,96],[[102,58,102,20],[72,79,38,77]],[[175,49,222,49,233,46],[212,83,256,73,257,62]]],
  "bird-dog": [[92,49],[115,60],[179,59],[[113,86,111,113],[77,58,39,57]],[[219,59,259,59,271,59],[177,111,219,111,230,115]]],
  "side-plank-knees": [[70,50],[96,60],[154,88],[[96,111,61,111],[138,54,151,82]],[[201,109,245,88,254,94],[199,112,248,99,257,103]]]
};
export function movement(key){
  const [head,shoulder,hip,arms,legs] = poses[key];
  const limb = (start,points,color,width) => `<path d="M${start} L${points}" stroke="${color}" stroke-width="${width}"/>`;
  return `<svg class="pose" viewBox="0 0 300 142" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 119H278" stroke="#dc96b2" stroke-width="3"/>
    ${limb(shoulder,arms[0],"#b68199",10)}${limb(hip,legs[0],"#786778",14)}
    ${limb(head,shoulder,"#453540",12)}<circle cx="${head[0]}" cy="${head[1]}" r="14" fill="#352932"/>
    ${limb(shoulder,hip,"#a82460",25)}
    ${limb(hip,legs[1],"#30262f",16)}${limb(shoulder,arms[1],"#e59db7",11)}
    <circle cx="${shoulder[0]}" cy="${shoulder[1]}" r="8" fill="#d35387"/>
  </svg>`;
}
