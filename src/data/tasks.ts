import { Task, Gear } from '../types';

export const ALL_GEAR: Record<string, Gear> = {
  helmet: { 
    id: 'helmet', 
    name: 'Safety Helmet', 
    description: 'Protects against falling objects', 
    safetyReport: 'Absorbs up to 80% of impact energy from falling debris. Prevents skull fractures and traumatic brain injuries (TBI). Essential for all construction zones where overhead work is occurring.',
    icon: 'HardHat' 
  },
  gloves: { 
    id: 'gloves', 
    name: 'Heavy Duty Gloves', 
    description: 'Protects against cuts and abrasions', 
    safetyReport: 'Reinforced with cut-resistant fibers. Prevents 70% of hand injuries caused by sharp edges, punctures, and thermal burns during welding or material handling.',
    icon: 'Hand' 
  },
  boots: { 
    id: 'boots', 
    name: 'Steel-Toed Boots', 
    description: 'Protects feet from crushing', 
    safetyReport: 'Features a reinforced toe cap that handles up to 2,500 lbs of compression. Protects against punctures from nails and provides necessary ankle stability on uneven construction grounds.',
    icon: 'Footprints' 
  },
  goggles: { 
    id: 'goggles', 
    name: 'Safety Goggles', 
    description: 'Protects eyes from debris and sparks', 
    safetyReport: 'Impact-resistant polycarbonate lenses. Shields eyes from high-velocity particles (up to 150 fps), chemical splashes, and harmful UV radiation from welding arcs.',
    icon: 'Glasses' 
  },
  vest: { 
    id: 'vest', 
    name: 'Reflective Vest', 
    description: 'Increases visibility on site', 
    safetyReport: 'High-visibility fluorescent material with retro-reflective bands. Ensures operator visibility from 500ft+ away, drastically reducing accidents involving vehicles and heavy machinery.',
    icon: 'Shirt' 
  },
  harness: { 
    id: 'harness', 
    name: 'Safety Harness', 
    description: 'Prevents falls from heights', 
    safetyReport: 'Distributes fall-arrest forces across the thighs, pelvis, and chest. Properly used with a lanyard, it guarantees survival in falls over 6 feet by preventing ground impact.',
    icon: 'UtilityPole' 
  },
  mask: { 
    id: 'mask', 
    name: 'Respirator Mask', 
    description: 'Protects against dust and fumes', 
    safetyReport: 'N95 or P100 filtration efficiency. Filters out 95-99% of airborne particles, preventing long-term respiratory diseases like Silicosis and protecting against toxic welding fumes.',
    icon: 'Activity' 
  },
  ear_muffs: { 
    id: 'ear_muffs', 
    name: 'Ear Protection', 
    description: 'Protects against loud machinery', 
    safetyReport: 'NRR-rated sound dampening. Reduces decibel levels from heavy machinery (mixer/drills) to safe levels, preventing permanent Noise-Induced Hearing Loss (NIHL).',
    icon: 'Ear' 
  },
};

export const TASKS: Task[] = [
  {
    id: 'welding',
    name: 'Welding',
    description: 'Joining metal parts using high heat.',
    mandatoryGear: ['helmet', 'gloves', 'goggles', 'mask', 'boots', 'vest'],
    proceduralChecks: [
      'Visual inspection of welding machine cables',
      'Gas cylinders secured in upright position',
      'Flashback arrestors fitted to regulators',
      'Work area cleared of flammable materials',
      'Welding curtains or screens in place'
    ],
    riskLevel: 'High',
    potentialInjuries: ['Flash burns', 'Eye damage', 'Respiratory issues', 'Foot crush'],
    icon: 'Feather',
  },
  {
    id: 'height_work',
    name: 'Work at Height',
    description: 'Scaffolding or roof work.',
    mandatoryGear: ['helmet', 'harness', 'boots', 'vest'],
    proceduralChecks: [
      'Ladder inspected and secured at 4:1 ratio',
      'Harness anchor points verified',
      'Fall clearance distance calculated',
      'Tools secured with lanyards',
      'Warning signs and barriers installed below'
    ],
    riskLevel: 'Extreme',
    potentialInjuries: ['Fatal falls', 'Multiple fractures', 'Head trauma'],
    icon: 'Mountain',
  },
  {
    id: 'digging',
    name: 'Digging Trench',
    description: 'Excavation for utilities or foundations.',
    mandatoryGear: ['helmet', 'boots', 'vest', 'gloves'],
    proceduralChecks: [
      'Utility maps checked (gas/water/electric)',
      'Trench shoring or battering in place',
      'Safe access/egress provided every 7.5m',
      'Soil heaps kept 1m away from edge',
      'Gas monitoring performed if >1.2m deep'
    ],
    riskLevel: 'Medium',
    potentialInjuries: ['Soil collapse', 'Tool accidents', 'Dehydration'],
    icon: 'Grid',
  },
  {
    id: 'machinery',
    name: 'Operating Heavy Machinery',
    description: 'Crane, JCB, or mixer operation.',
    mandatoryGear: ['helmet', 'vest', 'boots', 'ear_muffs'],
    proceduralChecks: [
      'Pre-start maintenance checklist completed',
      'Reverse alarm and beacon functional',
      'Exclusion zone established with cones',
      'Banksman (Spotter) assigned and visible',
      'Ground conditions verified for stability'
    ],
    riskLevel: 'High',
    potentialInjuries: ['Crushing', 'Hearing loss', 'Visibility accidents'],
    icon: 'Hammer',
  },
  {
    id: 'electrical_work',
    name: 'Electrical Installation',
    description: 'Wiring and panel board setup.',
    mandatoryGear: ['helmet', 'gloves', 'boots', 'goggles', 'vest'],
    proceduralChecks: [
      'Lock-Out Tag-Out (LOTO) performed',
      'Tested for dead with verified equipment',
      'Insulated tools used correctly',
      'Rubber matting in place at panel',
      'Work area dry and free of moisture'
    ],
    riskLevel: 'High',
    potentialInjuries: ['Electric shock', 'Flash burns', 'Falls from step-ladders'],
    icon: 'Zap',
  },
  {
    id: 'demolition',
    name: 'Structural Demolition',
    description: 'Breaking down walls or concrete structures.',
    mandatoryGear: ['helmet', 'gloves', 'boots', 'goggles', 'ear_muffs', 'mask'],
    proceduralChecks: [
      'Dust suppression system (water) ready',
      'Services (power/gas) disconnected',
      'Load-bearing points identified and braced',
      'Debris chute secured correctly',
      'Exclusion zone larger than drop height'
    ],
    riskLevel: 'High',
    potentialInjuries: ['Falling debris', 'Dust inhalation', 'Flying projecticles'],
    icon: 'Bomb',
  },
  {
    id: 'confined_space',
    name: 'Confined Space Entry',
    description: 'Working in tanks, pits, or sewers.',
    mandatoryGear: ['helmet', 'mask', 'harness', 'boots', 'vest'],
    proceduralChecks: [
      'Atmospheric testing before entry',
      'Continuous air monitoring set up',
      'Standby person (Attendant) at entry',
      'Tripod and winch set for emergency extraction',
      'Permit to work signed and displayed'
    ],
    riskLevel: 'Extreme',
    potentialInjuries: ['Asphyxiation', 'Toxic gas exposure', 'Entrapment'],
    icon: 'ExternalLink',
  },
  {
    id: 'scaffolding',
    name: 'Scaffold Assembly',
    description: 'Erecting or dismantling temporary structures.',
    mandatoryGear: ['helmet', 'harness', 'gloves', 'boots', 'vest'],
    proceduralChecks: [
      'Base plates and sole boards on firm ground',
      'Ledgers and transoms level and secure',
      'Bracing installed per design',
      'Guardrails and toe boards fitted',
      'Scaffold tag (SCAF-TAG) updated'
    ],
    riskLevel: 'High',
    potentialInjuries: ['Structure collapse', 'Object drops', 'Falls from height'],
    icon: 'Grid',
  },
  {
    id: 'concrete_pouring',
    name: 'Concrete Pouring',
    description: 'Foundational casting and slab work.',
    mandatoryGear: ['helmet', 'boots', 'gloves', 'goggles', 'vest'],
    proceduralChecks: [
      'Formwork inspected for stability and bracing',
      'Washout area established for truck cleaning',
      'Vibrator equipment tested and grounded',
      'Skin protection (barrier cream) applied',
      'Trip hazards (rebar) flagged or capped'
    ],
    riskLevel: 'Medium',
    potentialInjuries: ['Chemical burns', 'Eye irritation', 'Back strain'],
    icon: 'Waves',
  },
  {
    id: 'forklift_op',
    name: 'Forklift Operation',
    description: 'Warehouse material handling and loading.',
    mandatoryGear: ['helmet', 'vest', 'boots'],
    proceduralChecks: [
      'Load capacity chart checked vs manifest',
      'Daily hydraulic leak inspection completed',
      'Horn and lights checked in low-light area',
      'Pedestrian floor markings verified clear',
      'Seatbelt mechanism functional and locked'
    ],
    riskLevel: 'High',
    potentialInjuries: ['Tip-over crush', 'Pedestrian collision', 'Stray load impact'],
    icon: 'Truck',
  },
  {
    id: 'chemical_handling',
    name: 'Chemical Handling',
    description: 'Mixing or transporting hazardous substances.',
    mandatoryGear: ['mask', 'gloves', 'goggles', 'vest', 'boots'],
    proceduralChecks: [
      'Safety Data Sheets (SDS) reviewed and available',
      'Emergency eyewash station verified functional',
      'Spill kit positioned within 5 meters',
      'Container labels checked for compatibility',
      'Ventilation system active and monitored'
    ],
    riskLevel: 'High',
    potentialInjuries: ['Chemical burns', 'Toxic inhalation', 'Blindness'],
    icon: 'FlaskConical',
  },
  {
    id: 'roofing_work',
    name: 'Roofing Installation',
    description: 'Tile or sheet placement on sloped surfaces.',
    mandatoryGear: ['helmet', 'harness', 'boots', 'vest', 'gloves'],
    proceduralChecks: [
      'Roof edge protection (guardrails) installed',
      'Weather conditions (wind/rain) verified safe',
      'Material hoist exclusion zone cordoned',
      'Harness tether length adjusted for edge',
      'Mobile phones restricted while on slope'
    ],
    riskLevel: 'Extreme',
    potentialInjuries: ['Fatal falls', 'Heat exhaustion', 'Puncture wounds'],
    icon: 'Home',
  },
  {
    id: 'painting_height',
    name: 'Painting at Height',
    description: 'Exterior facade coating using mobile platforms.',
    mandatoryGear: ['helmet', 'harness', 'mask', 'boots', 'vest'],
    proceduralChecks: [
      'MEWP (Cherry Picker) ground stability check',
      'Paint spill containment on platform ready',
      'Wind speed monitored (stop if >25mph)',
      'Harness clipped to certified anchor point',
      'Pedestrian exclusion zone under platform'
    ],
    riskLevel: 'High',
    potentialInjuries: ['Falls', 'Paint inhalation', 'Platform entrapment'],
    icon: 'Paintbrush',
  },
];
