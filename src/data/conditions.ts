/**
 * Conditions shown on the site. Every condition here has at least one video on the clinic's YouTube channel
 * (source: raw/research/2026-12-28-youtube-channel-catalogue.md). The `treatments` lists only contain
 * methods shown in his videos. Text is general patient education and is PENDING REVIEW BY SUGATA ADHIKARY
 * before public launch (wiki/site/content-plan.md).
 */
export type RegionId = 'neck-back' | 'shoulder' | 'knee' | 'arm-hand' | 'foot' | 'neuro' | 'lungs' | 'pelvic' | 'children';

export const regions: { id: RegionId; name: string; blurb: string; icon: string }[] = [
  { id: 'neck-back', name: 'Neck & back', blurb: 'Spondylosis, slipped disc, sciatica', icon: 'spine' },
  { id: 'shoulder', name: 'Shoulder', blurb: 'Frozen shoulder, stiffness, pain', icon: 'shoulder' },
  { id: 'knee', name: 'Knee', blurb: 'Arthritis, knee replacement, ACL', icon: 'knee' },
  { id: 'arm-hand', name: 'Elbow, wrist & hand', blurb: 'Tennis elbow, trigger finger, fractures', icon: 'hand' },
  { id: 'foot', name: 'Heel & foot', blurb: 'Heel pain, calcaneal spur', icon: 'foot' },
  { id: 'neuro', name: 'Nerves, balance & vertigo', blurb: "Vertigo, Bell's palsy, foot drop, neuropathy", icon: 'brain' },
  { id: 'lungs', name: 'Breathing & lungs', blurb: 'COPD, lung fibrosis, breathing exercises', icon: 'lungs' },
  { id: 'pelvic', name: 'Pelvic health', blurb: 'Urine leakage, pelvic floor weakness', icon: 'pelvis' },
  { id: 'children', name: 'Children', blurb: 'Cerebral palsy rehabilitation', icon: 'child' },
];

export interface Condition {
  slug: string;
  name: string;
  aka?: string;
  region: RegionId;
  summary: string;
  helps: string[];
  treatments: string[];
  redFlags: string[];
}

const postOpFlags = [
  'Increasing redness, discharge or bleeding from the wound, or fever',
  'Painful swelling of the calf, or sudden breathlessness or chest pain. Seek emergency care',
];
const spineFlags = [
  'Loss of bladder or bowel control, or numbness around the private parts. Seek emergency care',
  'Weakness in the legs or arms that is getting worse',
  'Pain after a fall or accident, or with fever or unexplained weight loss',
];

export const conditions: Condition[] = [
  {
    slug: 'cervical-spondylosis', name: 'Neck pain & cervical spondylosis', region: 'neck-back',
    summary: 'Age-related wear of the neck joints and discs. It can cause neck pain and stiffness, headaches, and sometimes pain or tingling that travels into the arm.',
    helps: ['Reduce pain and muscle spasm', 'Restore neck movement', 'Strengthen neck and upper-back muscles', 'Posture and work-desk advice'],
    treatments: ['Neck exercises', 'Cervical traction', 'TENS', 'Ultrasound therapy (UST)'],
    redFlags: ['Clumsy hands, or difficulty walking or balancing', 'Arm weakness or numbness that is getting worse', 'Neck pain after an injury, or with fever'],
  },
  {
    slug: 'lumbar-spondylosis', name: 'Low back pain & lumbar spondylosis', region: 'neck-back',
    summary: 'Wear of the lower-back joints and discs is one of the most common causes of low back pain and stiffness, especially after long sitting or bending.',
    helps: ['Ease pain and stiffness', 'Strengthen core and back muscles', 'Safe ways to sit, lift and bend', 'Home exercise plan'],
    treatments: ['Back exercises', 'Pelvic traction', 'Short-wave diathermy (SWD)', 'TENS', 'LASER therapy'],
    redFlags: spineFlags,
  },
  {
    slug: 'slipped-disc-pivd', name: 'Slipped disc (PIVD) & sciatica', aka: 'Prolapsed intervertebral disc', region: 'neck-back',
    summary: 'When a spinal disc bulges, it can press on a nerve and cause back pain with pain, tingling or numbness running down the leg (sciatica).',
    helps: ['Relieve nerve pain', 'Graded exercises to protect the spine', 'Return to daily activities step by step'],
    treatments: ['Disc-specific exercises', 'Pelvic traction', 'TENS'],
    redFlags: spineFlags,
  },
  {
    slug: 'spondylolisthesis', name: 'Spondylolisthesis', region: 'neck-back',
    summary: 'One vertebra slips forward over the one below. It can cause low back pain, tight hamstrings and sometimes leg pain.',
    helps: ['Core stabilisation to support the spine', 'Pain relief', 'Advice on activities to avoid'],
    treatments: ['Stabilisation exercises'],
    redFlags: spineFlags,
  },
  {
    slug: 'frozen-shoulder', name: 'Frozen shoulder', aka: 'Adhesive capsulitis', region: 'shoulder',
    summary: 'The shoulder joint capsule becomes tight and painful, so lifting the arm, reaching behind the back or sleeping on that side gets difficult. It is more common in people with diabetes.',
    helps: ['Reduce pain', 'Gradually regain shoulder movement', 'Exercises you can continue at home'],
    treatments: ['Pulley exercises', 'Stick exercises', 'Shoulder wheel', 'IFT (interferential therapy)', 'Ultrasound therapy (UST)'],
    redFlags: ['Shoulder or arm pain with chest pain, sweating or breathlessness. Seek emergency care', 'A hot, red, swollen joint or fever', 'Pain after a fall, especially if the arm looks deformed'],
  },
  {
    slug: 'knee-osteoarthritis', name: 'Knee pain & osteoarthritis', region: 'knee',
    summary: 'Wear of the knee cartilage causes pain, stiffness and difficulty with stairs, squatting or sitting on the floor.',
    helps: ['Strengthen thigh and hip muscles to support the knee', 'Reduce pain and stiffness', 'Advice on walking, stairs and weight'],
    treatments: ['Knee strengthening exercises'],
    redFlags: ['A hot, red, very swollen knee or fever', 'Unable to put weight on the leg after an injury'],
  },
  {
    slug: 'knee-replacement-rehab', name: 'Knee replacement (TKR) rehabilitation', region: 'knee',
    summary: 'Physiotherapy after total knee replacement surgery helps you bend and straighten the new knee, walk confidently and get back to daily life.',
    helps: ['Regain knee bending and straightening', 'Walking training, from walker to independent', 'Strengthening and balance', 'A structured programme in line with your surgeon’s advice'],
    treatments: ['Post-operative exercise programme', 'Gait training'],
    redFlags: postOpFlags,
  },
  {
    slug: 'acl-surgery-rehab', name: 'ACL surgery rehabilitation', aka: 'Anterior cruciate ligament reconstruction', region: 'knee',
    summary: 'After ACL reconstruction, a stage-by-stage rehabilitation protocol restores movement, strength and stability so that you can return to sport and activity safely.',
    helps: ['Restore knee movement', 'Progressive strengthening', 'Balance and return-to-activity training'],
    treatments: ['Post-operative ACL protocol'],
    redFlags: postOpFlags,
  },
  {
    slug: 'tennis-elbow', name: 'Tennis elbow', aka: 'Lateral epicondylitis', region: 'arm-hand',
    summary: 'Pain on the outer side of the elbow from overuse of the forearm muscles. It is common with repetitive gripping, lifting or household work, not just tennis.',
    helps: ['Settle pain', 'Strengthen the forearm muscles', 'Activity and grip advice'],
    treatments: ['IFT (interferential therapy)', 'Ultrasound therapy (UST)', 'Exercises'],
    redFlags: ['Swelling or deformity after a fall', 'Numbness or weakness in the hand'],
  },
  {
    slug: 'de-quervains-tenosynovitis', name: 'De Quervain’s tenosynovitis', aka: 'Wrist pain on the thumb side', region: 'arm-hand',
    summary: 'Inflammation of the tendons on the thumb side of the wrist makes gripping, lifting a baby or wringing clothes painful.',
    helps: ['Reduce pain and swelling', 'Tendon exercises', 'Advice to rest the tendons'],
    treatments: ['Exercises', 'Ultrasound therapy (UST)', 'LASER therapy'],
    redFlags: ['Severe swelling or redness with fever', 'Numbness in the fingers'],
  },
  {
    slug: 'trigger-finger-thumb', name: 'Trigger finger & trigger thumb', region: 'arm-hand',
    summary: 'A finger or thumb catches or locks when you bend it, then snaps straight. This happens because a tendon cannot glide smoothly.',
    helps: ['Ease pain and stiffness', 'Tendon-gliding exercises', 'Daily-use advice'],
    treatments: ['Finger exercises', 'Ultrasound therapy (UST)'],
    redFlags: ['A finger stuck fully bent that cannot be straightened', 'Redness, heat and swelling with fever'],
  },
  {
    slug: 'wrist-drop', name: 'Wrist drop', aka: 'Radial nerve palsy', region: 'neuro',
    summary: 'Weakness of the muscles that lift the wrist and fingers, usually because the radial nerve has been injured or compressed.',
    helps: ['Stimulate and strengthen weak muscles', 'Keep the joints mobile', 'Improve hand function'],
    treatments: ['Faradic electrical stimulation', 'Exercises'],
    redFlags: ['Sudden weakness with face drooping or slurred speech. Seek emergency care (possible stroke)'],
  },
  {
    slug: 'elbow-fracture-rehab', name: 'Elbow fracture rehabilitation', aka: 'After distal humerus fracture surgery', region: 'arm-hand',
    summary: 'After an elbow fracture heals or is operated on, the elbow is often stiff. Physiotherapy helps regain movement and strength.',
    helps: ['Ease stiffness', 'Regain bending and straightening', 'Strengthen the arm'],
    treatments: ['Wax bath', 'Exercises'],
    redFlags: ['Increasing pain, swelling or numbness in the hand', 'Fever or wound problems after surgery'],
  },
  {
    slug: 'heel-pain-calcaneal-spur', name: 'Heel pain & calcaneal spur', region: 'foot',
    summary: 'Pain under the heel, typically worst with the first steps in the morning. It is often linked to plantar fasciitis or a heel spur.',
    helps: ['Reduce pain', 'Stretching and strengthening for the foot and calf', 'Footwear advice'],
    treatments: ['Wax bath', 'Ultrasound therapy (UST)', 'Faradic foot bath'],
    redFlags: ['Unable to walk after an injury', 'Numbness, colour change or a wound on the foot (especially with diabetes)'],
  },
  {
    slug: 'foot-drop', name: 'Foot drop', region: 'neuro',
    summary: 'Difficulty lifting the front of the foot, so the toes drag while walking. It is usually caused by a nerve problem in the leg or back.',
    helps: ['Stimulate and strengthen weak muscles', 'Walking training', 'Prevent stiffness and falls'],
    treatments: ['Faradic electrical stimulation', 'Exercises'],
    redFlags: ['Sudden onset with severe back pain or bladder problems. Seek emergency care', 'Weakness spreading to other parts of the body'],
  },
  {
    slug: 'bells-palsy', name: 'Bell’s palsy', aka: 'Facial nerve palsy', region: 'neuro',
    summary: 'Sudden weakness on one side of the face from a facial nerve problem. It affects smiling, closing the eye and eating.',
    helps: ['Facial muscle exercises', 'Electrical stimulation of the facial muscles', 'Eye-care and daily-life advice'],
    treatments: ['Galvanic stimulation', 'Facial exercises'],
    redFlags: ['Face weakness with arm or leg weakness, or slurred speech. Seek emergency care (possible stroke)', 'Eye cannot close fully. See a doctor to protect the eye'],
  },
  {
    slug: 'vertigo-dizziness', name: 'Vertigo & dizziness', region: 'neuro',
    summary: 'A spinning sensation or unsteadiness, often triggered by head movements. Vestibular exercises help the brain and inner ear recover balance.',
    helps: ['Vestibular (balance-organ) exercises', 'Reduce dizziness with head movements', 'Fall-prevention advice'],
    treatments: ['Vestibular exercises'],
    redFlags: ['Dizziness with double vision, slurred speech, weakness, severe headache or inability to walk. Seek emergency care'],
  },
  {
    slug: 'balance-coordination', name: 'Balance & coordination problems', region: 'neuro',
    summary: 'Unsteadiness and poor coordination after illness, nerve conditions or with ageing increase the risk of falls.',
    helps: ['Progressive balance training', 'Coordination exercises', 'Confidence in walking and daily tasks'],
    treatments: ['Balance and coordination exercise programme'],
    redFlags: ['Sudden new loss of balance with other new symptoms. Seek emergency care'],
  },
  {
    slug: 'diabetic-neuropathy', name: 'Diabetic neuropathy', region: 'neuro',
    summary: 'Long-term diabetes can damage nerves, causing numbness, burning or tingling in the feet and hands, and poor balance.',
    helps: ['Exercises for strength and balance', 'Improve circulation and sensation awareness', 'Foot-care advice'],
    treatments: ['Exercise programme'],
    redFlags: ['Any wound, ulcer or colour change on the foot. See your doctor promptly'],
  },
  {
    slug: 'breathing-copd', name: 'Breathing exercises & COPD', region: 'lungs',
    summary: 'Breathing exercises help people with COPD, asthma or reduced lung function breathe more efficiently and clear mucus.',
    helps: ['Deep-breathing techniques', 'Better control of breathlessness', 'Improve stamina'],
    treatments: ['Breathing exercises'],
    redFlags: ['Breathlessness at rest that is getting worse, blue lips, or chest pain. Seek emergency care'],
  },
  {
    slug: 'pulmonary-fibrosis', name: 'Pulmonary (lung) fibrosis', region: 'lungs',
    summary: 'Scarring of the lung tissue makes breathing harder. Exercises help maintain breathing capacity and daily activity.',
    helps: ['Breathing exercises', 'Gentle conditioning', 'Energy-saving techniques'],
    treatments: ['Breathing exercise programme'],
    redFlags: ['Sudden worsening of breathlessness, chest pain or fever. Seek medical care'],
  },
  {
    slug: 'pelvic-floor-incontinence', name: 'Urine leakage & pelvic floor weakness', aka: 'Urinary incontinence', region: 'pelvic',
    summary: 'Leaking urine when coughing, sneezing or lifting is common, especially after childbirth or with age. Pelvic floor exercises can strengthen the muscles that control the bladder.',
    helps: ['Pelvic floor (Kegel) exercises taught correctly', 'Bladder habits advice', 'Gradual strengthening'],
    treatments: ['Pelvic floor exercise programme'],
    redFlags: ['Blood in the urine, burning, fever or pain. See a doctor'],
  },
  {
    slug: 'cerebral-palsy', name: 'Cerebral palsy (children)', region: 'children',
    summary: 'Physiotherapy helps children with cerebral palsy build strength, balance and walking ability, using play-based exercises and supportive devices.',
    helps: ['Walking training with calipers', 'Strength and balance through play', 'Guidance for parents at home'],
    treatments: ['Calipers (KAFO) walking', 'Modified bike'],
    redFlags: ['New seizures or a sudden loss of skills. See the child’s doctor'],
  },
];
