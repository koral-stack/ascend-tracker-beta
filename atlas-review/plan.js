// ASCEND 2.1 — public-safe workout templates; no personal logs or health details.
// name | sets | target | rest seconds | mode | group (optional)
const make=(block,lines)=>lines.trim().split('\n').map(l=>{let [name,sets,target,rest='0',mode='reps',group='']=l.split('|');return {block,name,sets:+sets,target,rest:+rest,mode,group}});
 // Stable exercise identity: explicit keys; never regenerate on a rename. Slot IDs remain unchanged.
const EXERCISE_KEYS=Object.freeze({
  "45° Leg Press": "ex-45-leg-press",
  "90/90 Breathing": "ex-90-90-breathing",
  "90/90 Hip Flow": "ex-90-90-hip-flow",
  "90/90 Hip Switch": "ex-90-90-hip-switch",
  "A-March → A-Skip": "ex-a-march-a-skip",
  "Ab Wheel Rollout": "ex-ab-wheel-rollout",
  "Active Straight Leg Raise": "ex-active-straight-leg-raise",
  "Adductor Rockback": "ex-adductor-rockback",
  "Alternating Plate Taps": "ex-alternating-plate-taps",
  "Ankle Bounces": "ex-ankle-bounces",
  "Ankle Rocks": "ex-ankle-rocks",
  "Assisted Dips": "ex-assisted-dips",
  "Assisted Pistol Squat": "ex-assisted-pistol-squat",
  "Assisted Pull-Ups": "ex-assisted-pull-ups",
  "Band-Resisted Single-Leg Drive": "ex-band-resisted-single-leg-drive",
  "Barbell Back Squat": "ex-barbell-back-squat",
  "Bird Dog": "ex-bird-dog",
  "Box Jumps": "ex-box-jumps",
  "Boxing Fundamentals": "ex-boxing-fundamentals",
  "Boxing Technique": "ex-boxing-technique",
  "Broad Jump": "ex-broad-jump",
  "Bulgarian Split Squat": "ex-bulgarian-split-squat",
  "Cable Glute Kickback": "ex-cable-glute-kickback",
  "Cable Lateral Raise": "ex-cable-lateral-raise",
  "Cable Rotational Row": "ex-cable-rotational-row",
  "Cable Straight Arm Pulldown": "ex-cable-straight-arm-pulldown",
  "Cat-Cow": "ex-cat-cow",
  "Chest Supported T-Bar Row": "ex-chest-supported-t-bar-row",
  "Chest-to-Wall Handstand": "ex-chest-to-wall-handstand",
  "Controlled Freestyle": "ex-controlled-freestyle",
  "Cossack Squat": "ex-cossack-squat",
  "Couch Stretch": "ex-couch-stretch",
  "DB Lateral Step-Up": "ex-db-lateral-step-up",
  "Dead Bug": "ex-dead-bug",
  "Dead Hang": "ex-dead-hang",
  "Deep Squat Hold": "ex-deep-squat-hold",
  "Dynamic Reverse Lunge": "ex-dynamic-reverse-lunge",
  "Easy Shadowboxing": "ex-easy-shadowboxing",
  "Explosive Push-Up": "ex-explosive-push-up",
  "Forward-Backward Quick Feet": "ex-forward-backward-quick-feet",
  "Forward-Backward Step": "ex-forward-backward-step",
  "Gorilla Row": "ex-gorilla-row",
  "Half-Kneeling Hamstring Stretch": "ex-half-kneeling-hamstring-stretch",
  "Half-Kneeling Landmine Press": "ex-half-kneeling-landmine-press",
  "Half-Split Stretch": "ex-half-split-stretch",
  "Hanging Leg Raise": "ex-hanging-leg-raise",
  "Hip Abductor": "ex-hip-abductor",
  "Hip Abductor Machine": "ex-hip-abductor-machine",
  "Hip CARs": "ex-hip-cars",
  "Hip Flexor Stretch": "ex-hip-flexor-stretch",
  "Hip Hinge Drill": "ex-hip-hinge-drill",
  "Incline DB Bench Press": "ex-incline-db-bench-press",
  "Incline DB Curl": "ex-incline-db-curl",
  "Jump Rope or Easy Footwork": "ex-jump-rope-or-easy-footwork",
  "KB Halo": "ex-kb-halo",
  "KB Reverse Lunge": "ex-kb-reverse-lunge",
  "KB Swing": "ex-kb-swing",
  "Kettlebell Swing": "ex-kettlebell-swing",
  "Kickboxing Integration": "ex-kickboxing-integration",
  "Kickboxing Technique": "ex-kickboxing-technique",
  "Knee-to-Wall Ankle Mobilization": "ex-knee-to-wall-ankle-mobilization",
  "Kneeling Cable Crunch": "ex-kneeling-cable-crunch",
  "L-Sit": "ex-l-sit",
  "L-Sit Hold": "ex-l-sit-hold",
  "Landmine Single-Leg RDL": "ex-landmine-single-leg-rdl",
  "Lateral Bound → Single-Leg Hop": "ex-lateral-bound-single-leg-hop",
  "Lateral Hop & Stick": "ex-lateral-hop-and-stick",
  "Lateral In-Out": "ex-lateral-in-out",
  "Lateral Speed Step → Stick": "ex-lateral-speed-step-stick",
  "Lateral Step": "ex-lateral-step",
  "Lever Seated Reverse Fly": "ex-lever-seated-reverse-fly",
  "Low Box Drop Landing": "ex-low-box-drop-landing",
  "Lying Hamstring Curl": "ex-lying-hamstring-curl",
  "Machine Calf Raise": "ex-machine-calf-raise",
  "Machine Hip Thrust": "ex-machine-hip-thrust",
  "Movement & Technique": "ex-movement-and-technique",
  "Muay Thai Movement": "ex-muay-thai-movement",
  "Muay Thai Technique": "ex-muay-thai-technique",
  "Open Book Rotation": "ex-open-book-rotation",
  "Overhead Cable Triceps Extension": "ex-overhead-cable-triceps-extension",
  "Overhead Med Ball Slam": "ex-overhead-med-ball-slam",
  "Pallof Press": "ex-pallof-press",
  "Planche Lean": "ex-planche-lean",
  "Pogo Jumps": "ex-pogo-jumps",
  "Pogo → Lateral Stick": "ex-pogo-lateral-stick",
  "Puppy Pose": "ex-puppy-pose",
  "Relaxed Breathing": "ex-relaxed-breathing",
  "Romanian Deadlift": "ex-romanian-deadlift",
  "Rope Triceps Pushdown": "ex-rope-triceps-pushdown",
  "Scapular Pull-Ups": "ex-scapular-pull-ups",
  "Scapular Push-Up": "ex-scapular-push-up",
  "Seated Compression Lift": "ex-seated-compression-lift",
  "Seated DB Shoulder Press": "ex-seated-db-shoulder-press",
  "Seated Pike Compression Lift": "ex-seated-pike-compression-lift",
  "Seated Straddle Compression Lift": "ex-seated-straddle-compression-lift",
  "Short Accelerations": "ex-short-accelerations",
  "Short-Lever Copenhagen Plank": "ex-short-lever-copenhagen-plank",
  "Shoulder CARs": "ex-shoulder-cars",
  "Side Plank": "ex-side-plank",
  "Side Plank Hip Adduction": "ex-side-plank-hip-adduction",
  "Single-Leg Forward Hop & Stick": "ex-single-leg-forward-hop-and-stick",
  "Single-Leg Vertical Jump & Stick": "ex-single-leg-vertical-jump-and-stick",
  "Split Stance Pogo": "ex-split-stance-pogo",
  "Stance Control & Direction Change": "ex-stance-control-and-direction-change",
  "Standing Pallof Press": "ex-standing-pallof-press",
  "Step & Pivot": "ex-step-and-pivot",
  "Strict Pull-Ups": "ex-strict-pull-ups",
  "Suitcase / Farmer / Front Rack Carry": "ex-suitcase-farmer-front-rack-carry",
  "Supported Pancake Stretch": "ex-supported-pancake-stretch",
  "Thoracic Rotation": "ex-thoracic-rotation",
  "Thread the Needle": "ex-thread-the-needle",
  "Toe Pulls or Controlled Kick-Ups": "ex-toe-pulls-or-controlled-kick-ups",
  "Uneven Push-Up": "ex-uneven-push-up",
  "Wall Slides": "ex-wall-slides",
  "Wall Weight Shifts": "ex-wall-weight-shifts",
  "Weighted Bear Crawl": "ex-weighted-bear-crawl",
  "World’s Greatest Stretch": "ex-worlds-greatest-stretch",
  "Wrist Conditioning": "ex-wrist-conditioning",
  "Wrist Flexion & Extension Rocks": "ex-wrist-flexion-and-extension-rocks"
});
const exerciseKeyForName=name=>Object.hasOwn(EXERCISE_KEYS,name)?EXERCISE_KEYS[name]:null;
const W=(id,title,category,minutes,description,blocks)=>({id,title,category,minutes,description,exercises:blocks.flatMap(([b,l])=>make(b,l)).map((e,i)=>({...e,id:`${id}-${i+1}`,exerciseKey:exerciseKeyForName(e.name)}))});
const PLAN=[
W('foundation','FOUNDATION','Strength',60,'Lower strength · Glutes · Vertical power',[
['Movement prep',`90/90 Hip Flow|1|6/side|0|side
Ankle Rocks|1|8/side|0|side
Dynamic Reverse Lunge|1|5/side|0|side`],['Power (optional impact)',`Pogo Jumps|2|10|30
Box Jumps|2|3|90
Single-Leg Vertical Jump & Stick|2|3/side|90|side`],['Main strength',`Machine Hip Thrust|3|6–8|150|weight
Barbell Back Squat|3|6–8|150|weight
Bulgarian Split Squat|2|8–10/side|90|weightSide`],['Accessory',`Lying Hamstring Curl|2|10–12|60|weight
Hip Abductor|2|12–20|60|weight`],['Skill & stability',`Assisted Pistol Squat|2|4/side|45|side
Dead Bug|2|6/side|30|side`]]),
W('ascent','ASCENT','Strength',60,'Upper strength · Pull power · Push skills',[
['Movement prep',`Scapular Pull-Ups|1|8
Wall Slides|1|10
Wrist Conditioning|1|60 sec|0|time`],['Pull skill',`Strict Pull-Ups|3|1–2|120
Assisted Pull-Ups|2|5–6|90|assist`],['Push skill',`Uneven Push-Up|2|4–6/side|60|side
Planche Lean|2|10–15 sec|45|time`],['Main strength',`Incline DB Bench Press|3|6–10|120|weight
Chest Supported T-Bar Row|3|8–10|90|weight
Half-Kneeling Landmine Press|2|8/side|90|weightSide`],['Accessory superset',`Cable Lateral Raise|2|12–15|0|weight|A
Rope Triceps Pushdown|2|10–15|60|weight|A`],['Core',`Pallof Press|2|8–10/side|30|weightSide`]]),
W('ignition','IGNITION','Athletic',60,'Acceleration · Explosive power · Unilateral strength',[
['Movement prep',`World’s Greatest Stretch|1|4/side|0|side
A-March → A-Skip|2|10–15 m|0|distance
Weighted Bear Crawl|2|8–10 m|30|carry`],['Plyometric block (optional impact)',`Low Box Drop Landing|2|3|45
Broad Jump|3|3|90
Single-Leg Forward Hop & Stick|2|3/side|60|side`],['Acceleration (optional impact)',`Short Accelerations|4|10–20 m|120|distance`],['Power',`Overhead Med Ball Slam|3|5|60|weight`],['Strength flow',`Kettlebell Swing|3|8|0|weight|A
KB Reverse Lunge|3|6/side|0|weightSide|A
Landmine Single-Leg RDL|3|6/side|120|weightSide|A`],['Core stability',`Short-Lever Copenhagen Plank|2|15–20 sec/side|30|timeSide
Pallof Press|2|8/side|30|weightSide`]]),
W('sculpt','SCULPT','Strength',60,'Glute hypertrophy · Posterior chain',[
['Movement prep',`Cossack Squat|1|6/side|0|side
Hip Hinge Drill|1|10
Bird Dog|1|6/side|0|side`],['Core skills',`L-Sit Hold|2|10–15 sec|45|time
Seated Compression Lift|2|8–10|45`],['Main hypertrophy',`Romanian Deadlift|3|8–10|120|weight
45° Leg Press|3|8–12|120|weight
DB Lateral Step-Up|2|8–10/side|90|weightSide`],['Accessory',`Cable Glute Kickback|2|12–15/side|45|weightSide
Hip Abductor Machine|2|15–20|45|weight`],['Core & calves',`Kneeling Cable Crunch|2|10–15|45|weight
Machine Calf Raise|2|10–15|45|weight`]]),
W('elevate','ELEVATE','Strength',60,'Upper hypertrophy · Handstand · Body control',[
['Movement prep',`World’s Greatest Stretch|1|4/side|0|side
Wrist Conditioning|1|60 sec|0|time
Scapular Push-Up|1|10`],['Handstand skill',`Chest-to-Wall Handstand|2|20–30 sec|45|time
Wall Weight Shifts|2|5/side|45|side
Toe Pulls or Controlled Kick-Ups|1|120 sec|0|time`],['Upper strength',`Assisted Pull-Ups|3|6–8|90|assist
Seated DB Shoulder Press|3|8–10|120|weight
Cable Rotational Row|2|8–10/side|60|weightSide
Assisted Dips|2|6–10|90|assist`],['Hypertrophy superset',`Cable Straight Arm Pulldown|2|10–15|0|weight|A
Lever Seated Reverse Fly|2|12–15|60|weight|A`],['Accessory superset',`Overhead Cable Triceps Extension|2|10–15|0|weight|B
Incline DB Curl|2|10–12|60|weight|B`]]),
W('momentum','MOMENTUM','Athletic',60,'Agility · Footwork · Multiplanar movement',[
['Movement prep (optional impact)',`Pogo → Lateral Stick|2|3/side|30|side
Weighted Bear Crawl|2|8–10 m|30|carry`],['Footwork',`Alternating Plate Taps|2|15–20 sec|30|time
Lateral In-Out|2|15–20 sec|30|time
Forward-Backward Quick Feet|2|15–20 sec|30|time`],['Agility (optional impact)',`Lateral Speed Step → Stick|3|3/side|45|side
Lateral Bound → Single-Leg Hop|2|2/side|60|side
Band-Resisted Single-Leg Drive|2|5/side|45|side`],['Strength flow',`KB Swing|3|8|0|weight|A
Gorilla Row|3|6/side|0|weightSide|A
KB Halo|3|5/direction|0|side|A
KB Reverse Lunge|3|6/side|90|weightSide|A`],['Loaded carries (rotate A/B/C)',`Suitcase / Farmer / Front Rack Carry|3|20–30 m|60|carry`],['Core',`Ab Wheel Rollout|2|6–10|60
Side Plank Hip Adduction|2|6–8/side|30|side`]]),
W('strike','STRIKE','Combat',60,'Boxing · Kickboxing · Muay Thai',[
['Movement prep · 7 min',`Jump Rope or Easy Footwork|1|120 sec|0|time
Shoulder CARs|1|5/side|0|side
Hip CARs|1|5/side|0|side
Ankle Bounces|1|30 sec|0|time
Easy Shadowboxing|1|120 sec|0|time`],['Combat plyometrics · optional',`Split Stance Pogo|2|10|30
Lateral Hop & Stick|2|3/side|45|side
Explosive Push-Up|2|3–5|60`],['Footwork · 10 min',`Forward-Backward Step|2|45 sec|30|time
Lateral Step|2|45 sec|30|time
Step & Pivot|2|45 sec|30|time
Stance Control & Direction Change|2|45 sec|30|time`],['Technical shadowboxing · 12 min',`Boxing Fundamentals|1|180 sec|60|time
Kickboxing Integration|1|180 sec|60|time
Muay Thai Movement|1|180 sec|60|time`],['Bag work or shadowboxing · 18 min',`Boxing Technique|1|150 sec|60|time
Kickboxing Technique|1|150 sec|60|time
Muay Thai Technique|1|150 sec|60|time
Controlled Freestyle|1|150 sec|60|time
Movement & Technique|1|150 sec|0|time`],['Core & cooldown',`Standing Pallof Press|2|8/side|30|weightSide
Side Plank|1|20–30 sec/side|0|timeSide
Hip Flexor Stretch|1|30 sec/side|0|timeSide
Thoracic Rotation|1|5/side|0|side
Relaxed Breathing|1|60 sec|0|time`]]),
W('restore-a','RESTORE A · HIP & ANKLE','Mobility',15,'Lower body · Hips · Ankles', [['Mobility',`90/90 Hip Switch|2|6/side|0|side
Adductor Rockback|1|10/side|0|side
Cossack Squat|1|6/side|0|side
Couch Stretch|1|45 sec/side|0|timeSide
Half-Kneeling Hamstring Stretch|1|45 sec/side|0|timeSide
Knee-to-Wall Ankle Mobilization|2|8/side|0|side
Deep Squat Hold|2|30 sec|0|time`]]),
W('restore-b','RESTORE B · UPPER BODY','Mobility',15,'Upper body · Thoracic spine · Wrists',[['Mobility',`Cat-Cow|1|8
Thread the Needle|1|6/side|0|side
Open Book Rotation|1|6/side|0|side
Shoulder CARs|1|5/side|0|side
Wall Slides|2|10
Puppy Pose|2|30 sec|0|time
Dead Hang|2|20–30 sec|0|time
Wrist Flexion & Extension Rocks|1|60–120 sec|0|time`]]),
W('restore-c','RESTORE C · FLEXIBILITY & CONTROL','Mobility',20,'Active flexibility · Stability',[['Mobility & strength',`Hip CARs|1|5/side|0|side
Active Straight Leg Raise|2|6/side|0|side
Seated Pike Compression Lift|2|8
Seated Straddle Compression Lift|2|6
Supported Pancake Stretch|2|30 sec|0|time
Half-Split Stretch|1|45 sec/side|0|timeSide
Side Plank Hip Adduction|2|6–8/side|30|side
Bird Dog|2|6/side|0|side
90/90 Breathing|1|120 sec|0|time`]]),
W('home-core','HOME CORE','Core',12,'Optional · Replaces another core finisher',[['Core',`Hanging Leg Raise|2|6–10|45
Ab Wheel Rollout|2|6–10|60
L-Sit|2|10–20 sec|45|time
Dead Bug|2|6/side|30|side`]])];
const RECOVERY_ONLY45=new Set(['recovery-downshift','recovery-desk-reset','recovery-leg-reset']);
const RECOVERY_PLANS45=[
 W('recovery-downshift','DOWNSHIFT','Mobility',8,'Slow breathing · gentle spine & hips',[['Cooldown',`90/90 Breathing|2|90 sec|0|time
Cat-Cow|1|6|0|reps
Open Book Rotation|1|5/side|0|side
90/90 Hip Switch|1|5/side|0|side`]]),
 W('recovery-desk-reset','DESK RESET','Mobility',10,'Gentle shoulders · wrists · thoracic rotation',[['Cooldown',`Cat-Cow|1|6|0|reps
Open Book Rotation|1|6/side|0|side
Wall Slides|1|6|0|reps
Wrist Flexion & Extension Rocks|1|30 sec|0|time
90/90 Breathing|1|90 sec|0|time`]]),
 W('recovery-leg-reset','LEG RESET','Mobility',10,'Low-effort hips · calves · ankles',[['Cooldown',`90/90 Hip Switch|1|5/side|0|side
Knee-to-Wall Ankle Mobilization|1|6/side|0|side
Half-Kneeling Hamstring Stretch|1|20 sec/side|0|timeSide
90/90 Breathing|1|90 sec|0|time`]])
];
const SKILLS={PULL:['Dead Hang','Active Hang','Scapular Pull-Up','Australian Row','Chin-Up','Neutral Grip Pull-Up','Pull-Up','Wide Pull-Up','Commando Pull-Up','Chest-to-Bar Pull-Up','Explosive Pull-Up','High Pull-Up','Archer Pull-Up','Typewriter Pull-Up','Towel Pull-Up','Weighted Pull-Up','L-Sit Pull-Up','Muscle-Up Transition','Bar Muscle-Up','Ring Muscle-Up','One Arm Pull-Up Progression','One Arm Pull-Up'],PUSH:['Incline Push-Up','Knee Push-Up','Push-Up','Close Grip Push-Up','Diamond Push-Up','Wide Push-Up','Decline Push-Up','Uneven Push-Up','Archer Push-Up','Typewriter Push-Up','Ring Push-Up','Planche Lean','Pseudo Planche Push-Up','Pike Push-Up','Ring Dips','Handstand Push-Up Progression','Handstand Push-Up','One Arm Push-Up Progression','One Arm Push-Up','Planche Push-Up'],HANDSTAND:['Wall Handstand','Wall Line Hold','Weight Shifts','Shoulder Taps','Toe Pulls','Kick-Ups','Freestanding Handstand','Walking Handstand','Press to Handstand','Handstand Push-Up','Deficit Handstand Push-Up'],CORE:['Hollow Hold','Hanging Knee Raise','Hanging Leg Raise','Toes-to-Bar','L-Sit','V-Sit','Compression Hold','Dragon Flag Negative','Dragon Flag','Manna'],'FRONT LEVER':['Tuck Front Lever','Advanced Tuck Front Lever','One Leg Front Lever','Straddle Front Lever','Full Front Lever','Front Lever Pull-Up'],'BACK LEVER':['German Hang','Skin The Cat','Tuck Back Lever','Advanced Tuck Back Lever','One Leg Back Lever','Straddle Back Lever','Full Back Lever'],PLANCHE:['Frog Stand','Crow Pose','Planche Lean','Tuck Planche','Advanced Tuck Planche','One Leg Planche','Straddle Planche','Full Planche','Planche Push-Up'],LOWER:['Assisted Pistol Squat','Box Pistol Squat','Counterweight Pistol Squat','Full Pistol Squat','Shrimp Squat','Nordic Curl'],'HUMAN FLAG':['Vertical Flag Hold','Tuck Human Flag','Straddle Human Flag','Human Flag']};

// ASCEND 3.1 exercise catalogue. Explicit classifications, distinct exercise identities.
// pattern | primary muscle group | equipment | difficulty
const EXERCISE_CLASSES33=[
['Squat','Quadriceps / glutes','Bodyweight','Intermediate','Cossack Squat;Assisted Pistol Squat'],
['Squat','Quadriceps / glutes','Barbell','Intermediate','Barbell Back Squat'],
['Squat','Quadriceps / glutes','Machine','Beginner','45° Leg Press'],
['Lunge / step','Quadriceps / glutes','Dumbbells','Intermediate','Bulgarian Split Squat;DB Lateral Step-Up'],
['Lunge / step','Quadriceps / glutes','Kettlebell','Intermediate','KB Reverse Lunge'],
['Lunge / step','Quadriceps / glutes','Bodyweight','Beginner','Dynamic Reverse Lunge'],
['Hip hinge','Hamstrings / glutes','Barbell','Intermediate','Romanian Deadlift'],
['Hip hinge','Hamstrings / glutes','Landmine','Intermediate','Landmine Single-Leg RDL'],
['Hip hinge','Hamstrings / glutes','Bodyweight','Beginner','Hip Hinge Drill'],
['Hip hinge / power','Glutes / hamstrings','Kettlebell','Intermediate','KB Swing;Kettlebell Swing'],
['Hip extension','Glutes','Machine','Beginner','Machine Hip Thrust'],
['Hip extension','Glutes','Cable','Beginner','Cable Glute Kickback'],
['Hip abduction','Glutes','Machine','Beginner','Hip Abductor;Hip Abductor Machine'],
['Knee flexion','Hamstrings','Machine','Beginner','Lying Hamstring Curl'],
['Ankle plantarflexion','Calves','Machine','Beginner','Machine Calf Raise'],
['Horizontal push','Chest / triceps','Dumbbells','Intermediate','Incline DB Bench Press'],
['Horizontal push','Chest / triceps','Bodyweight','Advanced','Uneven Push-Up;Explosive Push-Up;Planche Lean'],
['Vertical push','Shoulders / triceps','Dumbbells','Intermediate','Seated DB Shoulder Press'],
['Vertical push','Shoulders / triceps','Landmine','Intermediate','Half-Kneeling Landmine Press'],
['Vertical push','Chest / triceps','Machine','Intermediate','Assisted Dips'],
['Vertical pull','Back / biceps','Pull-up bar','Advanced','Strict Pull-Ups'],
['Vertical pull','Back / biceps','Machine','Intermediate','Assisted Pull-Ups'],
['Scapular control','Back / shoulders','Pull-up bar','Intermediate','Scapular Pull-Ups;Dead Hang'],
['Scapular control','Shoulders / serratus','Bodyweight','Beginner','Scapular Push-Up;Wall Slides'],
['Horizontal pull','Back / biceps','Machine','Intermediate','Chest Supported T-Bar Row'],
['Horizontal pull','Back / biceps','Cable','Intermediate','Cable Rotational Row'],
['Horizontal pull','Back / biceps','Kettlebell','Intermediate','Gorilla Row'],
['Shoulder extension','Back','Cable','Beginner','Cable Straight Arm Pulldown'],
['Shoulder abduction','Shoulders','Cable','Beginner','Cable Lateral Raise'],
['Shoulder horizontal abduction','Rear deltoids / back','Machine','Beginner','Lever Seated Reverse Fly'],
['Elbow extension','Triceps','Cable','Beginner','Rope Triceps Pushdown;Overhead Cable Triceps Extension'],
['Elbow flexion','Biceps','Dumbbells','Beginner','Incline DB Curl'],
['Shoulder control','Shoulders / core','Kettlebell','Intermediate','KB Halo'],
['Handstand','Shoulders / core','Wall','Advanced','Chest-to-Wall Handstand;Wall Weight Shifts;Toe Pulls or Controlled Kick-Ups'],
['Core compression','Core / hip flexors','Bodyweight','Advanced','L-Sit;L-Sit Hold'],
['Core compression','Core / hip flexors','Bodyweight','Intermediate','Seated Compression Lift;Seated Pike Compression Lift;Seated Straddle Compression Lift'],
['Core compression','Core / hip flexors','Pull-up bar','Advanced','Hanging Leg Raise'],
['Core anti-extension','Core','Ab wheel','Intermediate','Ab Wheel Rollout'],
['Core anti-extension','Core','Bodyweight','Beginner','Dead Bug;Bird Dog'],
['Core anti-rotation','Core','Cable / band','Beginner','Pallof Press;Standing Pallof Press'],
['Core lateral stability','Core / adductors','Bodyweight','Intermediate','Short-Lever Copenhagen Plank;Side Plank Hip Adduction'],
['Core lateral stability','Core','Bodyweight','Beginner','Side Plank'],
['Core flexion','Core','Cable','Beginner','Kneeling Cable Crunch'],
['Carry / crawl','Core / grip','Free weights','Intermediate','Weighted Bear Crawl;Suitcase / Farmer / Front Rack Carry'],
['Jump / landing','Calves / quadriceps / glutes','Bodyweight','Intermediate','Pogo Jumps;Pogo → Lateral Stick;Split Stance Pogo;Lateral Hop & Stick;Single-Leg Forward Hop & Stick;Single-Leg Vertical Jump & Stick;Broad Jump;Lateral Bound → Single-Leg Hop'],
['Jump / landing','Calves / quadriceps / glutes','Box','Intermediate','Box Jumps;Low Box Drop Landing'],
['Footwork / agility','Lower body','Bodyweight','Intermediate','A-March → A-Skip;Short Accelerations;Lateral Speed Step → Stick;Lateral In-Out;Forward-Backward Quick Feet;Forward-Backward Step;Lateral Step;Step & Pivot;Stance Control & Direction Change'],
['Footwork / agility','Lower body','Plate','Beginner','Alternating Plate Taps'],
['Footwork / agility','Lower body','Band','Intermediate','Band-Resisted Single-Leg Drive'],
['Footwork / agility','Lower body','Jump rope / bodyweight','Beginner','Jump Rope or Easy Footwork'],
['Power','Whole body','Medicine ball','Intermediate','Overhead Med Ball Slam'],
['Combat technique','Whole body','Bodyweight / bag','Intermediate','Boxing Fundamentals;Boxing Technique;Kickboxing Integration;Kickboxing Technique;Muay Thai Movement;Muay Thai Technique;Controlled Freestyle;Movement & Technique'],
['Combat technique','Whole body','Bodyweight','Beginner','Easy Shadowboxing'],
['Ankle mobility','Calves / ankles','Bodyweight','Beginner','Ankle Bounces;Ankle Rocks;Knee-to-Wall Ankle Mobilization'],
['Hip mobility','Hips / adductors','Bodyweight','Beginner','90/90 Hip Flow;90/90 Hip Switch;Hip CARs;Adductor Rockback;Hip Flexor Stretch;Couch Stretch;Deep Squat Hold'],
['Posterior-chain mobility','Hamstrings / hips','Bodyweight','Beginner','Active Straight Leg Raise;Half-Kneeling Hamstring Stretch;Half-Split Stretch;Supported Pancake Stretch'],
['Spinal mobility','Back / trunk','Bodyweight','Beginner','Cat-Cow;Thread the Needle;Open Book Rotation;Thoracic Rotation'],
['Shoulder mobility','Shoulders / back','Bodyweight','Beginner','Shoulder CARs;Puppy Pose'],
['Wrist mobility','Forearms / wrists','Bodyweight','Beginner','Wrist Conditioning;Wrist Flexion & Extension Rocks'],
['Whole-body mobility','Hips / trunk','Bodyweight','Beginner','World’s Greatest Stretch'],
['Breathing','Trunk / breathing','Bodyweight','Beginner','90/90 Breathing;Relaxed Breathing']
];
const EXERCISE_META33=Object.freeze(Object.fromEntries(EXERCISE_CLASSES33.flatMap(([pattern,muscles,equipment,difficulty,names])=>names.split(';').map(name=>[name,Object.freeze({pattern,muscles,equipment,difficulty})]))));
const EXERCISE_CATALOG33=Object.freeze(Object.entries(EXERCISE_KEYS).map(([name,id])=>{
 const slots=PLAN.flatMap(w=>w.exercises.filter(e=>e.exerciseKey===id).map(e=>({planId:w.id,slotId:e.id,discipline:w.category,block:e.block,mode:e.mode,target:e.target,sets:e.sets,rest:e.rest})));
 return Object.freeze({id,name,...(EXERCISE_META33[name]||{}),disciplines:[...new Set(slots.map(s=>s.discipline))],slots,mode:slots[0]?.mode});
}));


// Original coaching text. Each guide is tied to one immutable exercise identity.
const EXERCISE_GUIDES33=Object.freeze(Object.fromEntries([
 ['Wall Slides','Stand with your back near a wall, knees soft. Start with elbows bent and slide your arms upward as far as you can without arching the lower back; return slowly.','Keep ribs over pelvis and shoulders relaxed. Maintain only comfortable wall contact.','Forcing the wrists against the wall or extending the lower back to gain range.','Serratus anterior, lower trapezius, rotator cuff','wall-slide'],
 ['Hip Hinge Drill','Stand with knees softly bent. Move your hips backward while the trunk inclines as one unit; keep weight over the midfoot, then stand tall.','Think hips back, not knees forward. Keep a comfortable neutral spine.','Turning the hinge into a squat or rounding the trunk to reach lower.','Spinal erectors, trunk stabilizers','hinge'],
 ['Bird Dog','Start on hands and knees with hands beneath shoulders. Reach one arm forward and the opposite leg backward; pause, return, and alternate.','Reach long rather than high. Keep the pelvis level and breathe normally.','Twisting the pelvis or lifting the leg by arching the back.','Glutes, spinal stabilizers, shoulder stabilizers','bird-dog'],
 ['Dead Bug','Lie on your back with arms reaching up and hips and knees bent. Slowly lower one arm and the opposite leg toward the floor; return and alternate.','Exhale as you reach and keep your rib cage and pelvis steady. Shorten the range if the back arches.','Dropping both legs too far or using momentum.','Hip flexors, obliques','dead-bug'],
 ['Planche Lean','Set up in a straight-arm plank with hands on the floor or parallettes. Push the floor away and gradually shift shoulders ahead of hands, holding only a controllable lean.','Keep elbows straight, shoulder blades protracted and trunk braced; progress the lean gradually.','Bending elbows, letting hips sag, or forcing a painful wrist angle.','Serratus anterior, anterior deltoids, core',null],
 ['Uneven Push-Up','Place one hand on a low stable raised surface and the other on the floor. Lower the chest under control and press up; switch sides for the next side.','Keep hips and shoulders square as much as possible and adjust the elevation to control difficulty.','Using an unstable object, twisting excessively or bouncing out of the bottom.','Anterior deltoids, serratus, trunk stabilizers',null],
 ['Machine Hip Thrust','Adjust the machine so the pad rests securely across the hips, feet planted. Extend the hips until the trunk and thighs approach alignment, then lower under control.','Drive through the feet and finish with glutes rather than arching the lower back. Follow the specific machine setup.','Pad on the abdomen, excessive lumbar extension or pushing through toes only.','Hamstrings, quadriceps, trunk stabilizers',null],
 ['Barbell Back Squat','Set the bar securely across the upper back in a rack. With a stable stance, bend hips and knees together to a controllable depth; push through the whole foot to stand.','Brace before descending, keep knees tracking in the direction of toes, and use appropriately positioned safeties.','Losing foot contact, rushing the descent or using a depth beyond control.','Adductors, spinal erectors, core',null],
 ['Romanian Deadlift','Hold a barbell near the thighs. With soft knees, hinge at the hips and lower the bar close to the legs until hamstring tension limits range; extend the hips to stand.','Keep the bar close and let the hips travel back. End the descent before losing trunk control.','Squatting the load, reaching for the floor or rounding the back.','Spinal erectors, grip, core',null],
 ['Assisted Pull-Ups','Choose a manageable assistance setting on the machine. From a controlled hang, draw elbows down to raise yourself toward the bar; lower smoothly.','Use the same grip and machine setup for comparisons. More machine assistance makes the exercise easier.','Swinging, shortening range unintentionally or treating assistance as added load.','Biceps, forearms, scapular stabilizers',null],
 ['Strict Pull-Ups','Use a secure bar and a comfortable grip. Begin from a controlled hang, pull the elbows down until the chin clears the bar without craning the neck, and lower with control.','Keep the body quiet and use a range you can control.','Kipping when strict repetitions are intended, half reps or reaching with the chin.','Biceps, forearms, core',null],
 ['Dead Hang','Grip a secure overhead bar and let the body hang with feet clear of the floor. Use a comfortable shoulder position and keep the body steady until the planned hold ends.','Use a step to reach the bar and dismount safely. Do not force a painful shoulder position.','Jumping onto an insecure bar, swinging or dropping abruptly from fatigue.','Forearms, shoulder stabilizers',null],
 ['L-Sit Hold','Support yourself on stable parallettes or the floor. Press down through straight arms and lift the legs forward; use bent knees if a straight-leg hold is not controlled.','Keep shoulders active and feet clear. Log the actual variation and duration.','Holding breath, forcing straight legs with lost support or comparing different variations as identical.','Triceps, quadriceps, shoulder stabilizers',null],
 ['L-Sit','Support yourself on stable parallettes or the floor. Press down through straight arms and lift the legs forward; use bent knees if a straight-leg hold is not controlled.','Keep shoulders active and feet clear. Log the actual variation and duration.','Holding breath, forcing straight legs with lost support or comparing different variations as identical.','Triceps, quadriceps, shoulder stabilizers',null],
 ['Bulgarian Split Squat','Place the rear foot on a stable low support and set the front foot comfortably ahead. Bend the front hip and knee to lower, then drive through the front foot; switch sides.','Keep the front foot grounded, control depth and use support for balance if needed.','Pushing mostly from the rear foot or using an unstable bench.','Adductors, trunk stabilizers',null],
 ['45° Leg Press','Sit with the back supported and feet planted on the platform. Release the safeties as instructed, bend the knees to a controllable depth, then press the platform away.','Keep the pelvis supported and knees tracking with toes. Re-engage the safeties before exiting.','Lowering until the pelvis curls away from the pad or forcefully locking knees.','Glutes, adductors, hamstrings',null],
 ['Chest-to-Wall Handstand','From a supported plank with feet at the wall, walk feet up and hands closer only as far as you can control, keeping a safe exit path. Hold with arms straight.','Push tall through the shoulders and keep ribs controlled; practice with appropriate supervision or spotting if unfamiliar.','Walking too close without a rehearsed exit, collapsing through shoulders or forcing wrist discomfort.','Triceps, core, glutes',null],
 ['Ab Wheel Rollout','Kneel with the wheel beneath your shoulders. Roll forward slowly while keeping your trunk braced, then return using the abdominals.','Choose a range in which the lower back remains controlled.','Rolling farther than you can return from or sagging at the lower back.','Lats, shoulders, hip flexors',null],
 ['Kneeling Cable Crunch','Kneel facing a high cable with the rope held near the head. Curl the rib cage toward the pelvis, then return slowly.','Make the movement through the trunk, not an arm pull or deep hip hinge.','Pulling the rope with the arms or letting the stack jerk upward.','Obliques, hip stabilizers',null],
 ['Pallof Press','Set a cable or band at chest height and stand sideways to the anchor. Hold at the chest, press hands forward without rotating, then return.','Stay square through hips and ribs; use a load that allows control on both sides.','Turning toward the anchor, leaning sideways or using momentum.','Obliques, glutes, shoulder stabilizers',null],
 ['Standing Pallof Press','Stand sideways to a chest-height cable or band with feet grounded. Press hands away from the chest and return without letting the trunk turn.','Keep hips square, breathe and control the resistance on both sides.','Twisting toward the anchor or shrugging to compensate.','Obliques, glutes, shoulder stabilizers',null]
].map(([name,description,cue,error,secondary,illustration])=>[exerciseKeyForName(name),Object.freeze({description,cue,error,secondary,illustration})])));

// Original exercise-specific coaching descriptions; media are curated separately.
const EXERCISE_GUIDES38=Object.freeze({...EXERCISE_GUIDES33,...Object.fromEntries([["90/90 Breathing","Lie on your back with calves supported on a bench, hips and knees bent about 90 degrees. Breathe slowly into the lower ribs and exhale comfortably.","Relax the neck and avoid holding your breath.","Forcing the lower back flat or taking exaggerated breaths.","Diaphragm, obliques","Feet on wall"],["90/90 Hip Flow","Sit with both knees bent roughly 90 degrees, one leg in front and one behind. Rotate both knees through the center to the other side, adding a gentle forward inclination if comfortable.","Use hands for support and move smoothly through available hip rotation.","Forcing either knee down or twisting the knees.","Adductors, trunk stabilizers","Supported switches"],["90/90 Hip Switch","Sit with feet apart and knees bent. Let both knees move to one side, then rotate through center to the other side.","Keep the feet grounded where comfortable and control the rotation from the hips.","Bouncing into the end position or forcing a painful knee angle.","Adductors, deep hip rotators","Hands behind for support"],["A-March → A-Skip","March forward with alternating knee lifts and opposite arm action. When coordinated, add a small rhythmic skip to each step.","Stay tall, contact beneath the body and keep the bounce light.","Reaching far ahead with the foot or rushing the progression.","Core, hip flexors, calf complex","A-march only"],["Active Straight Leg Raise","Lie on your back with both legs extended. Raise one straight leg to a comfortable height, keeping the other leg down, then lower.","Keep pelvis steady and stop before the knee bends or the pelvis rolls.","Using momentum or forcing the leg toward the face.","Hip flexors, abdominals","Slight knee bend"],["Adductor Rockback","Start on hands and knees with one leg extended to the side and foot supported. Slowly move hips back and return.","Keep the trunk long and use a comfortable range.","Rotating the pelvis away or forcing the stretch.","Glutes, hamstrings","Smaller range"],["Alternating Plate Taps","Stand facing a stable low plate. Alternate tapping the top lightly with each foot without shifting your weight onto the plate.","Keep taps quick and low, with soft supporting knees.","Using an unstable plate or stomping on its edge.","Hip flexors, calves, trunk","Floor target taps"],["Ankle Bounces","Stand tall with knees soft and make small elastic ankle-driven bounces on both feet.","Use low amplitude and quiet contacts.","Deep knee bends, rigid landings or excessive height.","Foot intrinsic muscles, quadriceps","Supported calf raises"],["Ankle Rocks","Stand in a split stance or half-kneel with the front foot flat. Gently move the front knee forward and back over the toes.","Keep the heel down and knee aligned with the foot.","Collapsing the arch or forcing a blocked ankle.","Soleus, foot stabilizers","Wall-supported rocks"],["Assisted Dips","Set an assisted dip machine to a manageable assistance level. Support yourself with straight arms, bend elbows to a comfortable depth, and press back up.","Keep the shoulders controlled and use the same setup for comparisons.","Dropping into the bottom or treating assistance as added load.","Anterior deltoids, chest","Higher assistance"],["Assisted Pistol Squat","Hold a stable support and balance on one foot, other leg forward. Lower into a controlled single-leg squat and rise with only needed support.","Keep the working foot grounded and knee tracking with the toes.","Pulling excessively with the arms or forcing depth.","Glutes, adductors, trunk","Box-assisted pistol"],["Band-Resisted Single-Leg Drive","Use a securely anchored band at the hips or foot according to the drill setup. Balance on one leg and drive the other knee forward and upward, then return.","Maintain stable support-leg alignment and use light resistance.","Leaning back, allowing the band to snap back or using an insecure anchor.","Hip flexors, glute medius, core","Unresisted knee drive"],["Box Jumps","Face a stable low box. Use a shallow countermovement and jump onto it, landing with both feet fully supported; stand, then step down.","Choose a height you can land on quietly without excessive knee tuck.","Jumping onto an unstable box or repeatedly jumping down.","Calves, hamstrings, trunk","Lower box; squat jump"],["Boxing Fundamentals","Practice stance, guard, balanced steps and relaxed straight punches in the air at a controlled pace.","Return hands to guard and maintain balance while breathing.","Crossing feet or locking elbows at full extension.","Shoulders, trunk, calves","Stance and jab drill"],["Boxing Technique","Use the prescribed round for clean boxing combinations on a bag or in shadowboxing, resetting stance after each combination.","Use appropriate gloves and wraps for bag work; prioritize clean movement rather than force.","Reaching past balance, dropping guard or striking through wrist discomfort.","Triceps, obliques, hip rotators","Shadowboxing only"],["Broad Jump","Begin with feet comfortably apart, hinge and bend knees, swing arms and jump forward. Land on both feet and stabilize before resetting.","Aim for a controlled landing rather than maximum distance.","Landing stiff-legged or immediately rebounding without control.","Hamstrings, calves, core","Shorter jump; landing drill"],["Cable Glute Kickback","Attach an ankle cuff to a low cable and hold a stable support. Extend one hip backward without rotating the pelvis; return slowly.","Keep ribs and pelvis steady and use a manageable range.","Arching the back or swinging the leg to move more weight.","Hamstrings, core, glute medius","Supported standing hip extension"],["Cable Lateral Raise","Stand beside a low cable, hold the handle with the far hand or same-side hand according to setup, and raise the arm out to the side with a soft elbow. Lower slowly.","Lead with the upper arm in a comfortable shoulder plane.","Shrugging, twisting or using momentum.","Supraspinatus, upper trapezius, core","Single-arm dumbbell lateral raise"],["Cable Rotational Row","Stand in a stable stance facing a cable from a slight angle. Draw the handle toward the ribs while allowing controlled trunk rotation, then return.","Keep the feet and hips coordinated; distinguish rotation from lumbar twisting.","Jerking the stack or rotating farther than you can control.","Obliques, rear deltoids, biceps","Half-kneeling cable row"],["Cable Straight Arm Pulldown","Stand facing a high cable with arms nearly straight. Pull the handle in an arc toward the thighs, then return overhead under control.","Keep the elbow angle stable and ribs controlled.","Turning it into a triceps pushdown or arching the back.","Teres major, triceps long head, core","Band straight-arm pulldown"],["Cat-Cow","Begin on hands and knees. Slowly round the spine upward, then reverse toward a gentle comfortable extension.","Coordinate movement with easy breathing.","Forcing end-range neck or lumbar extension.","Abdominals, spinal erectors","Seated cat-cow"],["Chest Supported T-Bar Row","Adjust the chest pad and foot support. Pull the handles toward the torso, pause and lower without losing contact with the pad.","Keep shoulders controlled and use a consistent grip and range.","Lifting the chest off the pad or jerking the handles.","Biceps, rear deltoids, forearms","Chest-supported dumbbell row"],["Controlled Freestyle","Use the prescribed round to combine previously learned shadowboxing or bag techniques with deliberate resets and footwork.","Stay technically controlled, especially when tired.","Chasing speed or impact at the expense of balance.","Shoulders, trunk, legs","Single combination practice"],["Cossack Squat","Take a wide stance. Shift hips toward one side while bending that knee and extending the opposite leg, then return and switch.","Keep the bent-leg foot supported and use only comfortable depth.","Forcing the straight leg or collapsing the working knee inward.","Glutes, adductors, calves","Supported shallow Cossack"],["Couch Stretch","Half-kneel with rear shin near a wall or bench, padding the knee. Gently bring the torso upright while keeping the rear hip extended.","Slightly tuck the pelvis and avoid forcing the knee angle.","Arching the lower back to create more range.","Quadriceps, glutes","Half-kneeling hip flexor stretch"],["DB Lateral Step-Up","Stand beside a stable low step holding dumbbells. Place the nearer foot on the step, drive through that foot to rise, then lower slowly.","Keep the knee aligned and minimize push from the floor leg.","Using a high unstable box or dropping quickly on descent.","Adductors, glute medius, calves","Bodyweight lateral step-up"],["Deep Squat Hold","Lower into a supported or unsupported squat at a comfortable depth and hold while breathing calmly.","Maintain foot support and choose a depth that allows control.","Forcing depth or holding breath.","Adductors, calves, trunk","Counterbalanced squat hold"],["Dynamic Reverse Lunge","Step one foot backward, bend both knees to a controlled depth, then push through the front foot to stand. Alternate sides.","Maintain an upright controlled trunk and stable front foot.","Stepping too narrowly or bouncing at the bottom.","Glutes, hamstrings, core","Supported reverse lunge"],["Easy Shadowboxing","Move in a balanced stance and rehearse relaxed punches and small steps at easy intensity.","Breathe normally and return hands to guard.","Locking elbows or turning an easy warm-up into a maximal round.","Shoulders, trunk, calves","Stance practice"],["Explosive Push-Up","Start in a controlled plank. Lower the chest, then press quickly; only allow hands to leave the floor if you can land softly and maintain alignment.","Keep the body braced and prioritize quality over height.","Losing trunk position or landing with locked elbows.","Triceps, anterior deltoids, core","Fast incline push-up"],["Forward-Backward Quick Feet","Mark a short clear space or line. Make quick small steps forward and backward while staying balanced.","Keep contacts light and body over the feet.","Taking long reaching steps or crossing feet unintentionally.","Calves, hip flexors, trunk","Slow step pattern"],["Forward-Backward Step","From an athletic stance step forward with the lead foot and follow with the rear foot, then reverse the order to step back.","Maintain stance width and balance.","Bringing feet together or crossing them.","Calves, glutes, core","Slow controlled steps"],["Gorilla Row","Stand over two kettlebells in a stable wide hinge. Brace, row one bell toward the ribs and lower it, then alternate.","Keep hips and shoulders controlled and use a stable hinge.","Twisting the trunk or lifting from a rounded back.","Biceps, hamstrings, spinal stabilizers","Supported one-arm row"],["Half-Kneeling Hamstring Stretch","From half-kneeling extend the front leg with heel grounded and knee soft. Hinge forward gently over the front leg.","Move from the hips and keep the spine long.","Forcing the knee straight or rounding to reach the toes.","Calves, glutes","Smaller hinge"],["Half-Kneeling Landmine Press","Kneel with one knee padded and hold the secured landmine bar near the shoulder. Press diagonally forward and up, then lower.","Brace the trunk and keep the hips square.","Extending the lower back or allowing the bar to drift uncontrollably.","Triceps, serratus, core","Standing landmine press"],["Half-Split Stretch","From a low lunge shift the hips backward, extending the front leg with heel down. Incline forward gently and breathe.","Keep the front knee soft if needed.","Forcing a split or pulling the toes aggressively.","Calves, glutes","Hands on blocks"],["Hanging Leg Raise","Hang from a secure bar, brace, and lift legs toward the front using hip flexion and controlled pelvic movement. Lower without swinging.","Choose bent or straight knees according to control and record the variation.","Kipping or arching the back on descent.","Hip flexors, grip, lats","Hanging knee raise"],["Hip Abductor","Sit in the hip abduction machine with pads positioned as intended. Press knees outward through a controlled range and return slowly.","Keep pelvis supported and use consistent seat and pad settings.","Bouncing the stack or using trunk momentum.","Deep hip rotators, trunk stabilizers","Side-lying hip abduction"],["Hip Abductor Machine","Sit in the hip abduction machine with pads positioned as intended. Press knees outward through a controlled range and return slowly.","Keep pelvis supported and use consistent seat and pad settings.","Bouncing the stack or using trunk momentum.","Deep hip rotators, trunk stabilizers","Side-lying hip abduction"],["Hip CARs","Hold a stable support and lift one knee. Slowly circle the thigh through comfortable flexion, abduction and rotation, then reverse.","Keep the pelvis quiet and make the circle smaller if needed.","Twisting the whole trunk or forcing a painful end range.","Deep hip rotators, core","Supported smaller circles"],["Hip Flexor Stretch","Half-kneel with one foot forward and rear knee padded. Gently shift the hips forward while maintaining a neutral or slightly tucked pelvis.","Keep ribs above pelvis.","Arching the back or pushing into front-knee discomfort.","Quadriceps, glutes","Standing split-stance stretch"],["Incline DB Bench Press","Set a stable moderate incline bench. Lower dumbbells beside the upper chest with wrists stacked, then press upward and return.","Use a controlled range and secure foot support.","Flaring elbows excessively or bouncing out of the bottom.","Triceps, anterior deltoids","Lower incline press"],["Incline DB Curl","Sit against an incline bench holding dumbbells with arms hanging comfortably. Curl while keeping upper arms steady, then lower fully under control.","Keep wrists neutral and avoid shoulder movement.","Swinging the weights or forcing shoulder extension.","Brachialis, forearms","Seated dumbbell curl"],["Jump Rope or Easy Footwork","Use a suitable rope and clear floor, turning the rope from the wrists with low jumps; alternatively rehearse light steps without a rope.","Stay relaxed and keep contacts soft.","Large jumps or catching the rope while fatigued.","Calves, forearms, core","Ropeless footwork"],["KB Halo","Hold a light kettlebell securely near the chest. Guide it in a slow circle around the head, keeping trunk still, then reverse.","Use a range that clears the head and feels comfortable at the shoulders.","Moving the head around the bell or arching the back.","Rotator cuff, triceps, core","Smaller circle with lighter bell"],["KB Reverse Lunge","Hold a kettlebell in a secure prescribed position. Step backward into a lunge, then return through the front foot.","Keep the bell steady and front knee aligned.","Letting the bell swing or pushing mainly from the rear foot.","Adductors, core, calves","Bodyweight reverse lunge"],["KB Swing","With a kettlebell slightly ahead, hinge to grasp it, hike it between the thighs, then extend the hips sharply to let it float forward. Guide it back into the hinge.","Use hip drive, neutral wrists and a comfortable chest-height arc; park the bell under control.","Squatting every rep, lifting with the shoulders or overextending at the top.","Grip, trunk, upper back","Two-handed deadlift; lighter swing"],["Kettlebell Swing","With a kettlebell slightly ahead, hinge to grasp it, hike it between the thighs, then extend the hips sharply to let it float forward. Guide it back into the hinge.","Use hip drive, neutral wrists and a comfortable chest-height arc; park the bell under control.","Squatting every rep, lifting with the shoulders or overextending at the top.","Grip, trunk, upper back","Two-handed deadlift; lighter swing"],["Kickboxing Integration","Practice familiar punch and kick combinations slowly in the air, resetting to a balanced stance between sequences.","Use controlled hip rotation and return the kicking leg to stance.","Chasing kick height or continuing when balance deteriorates.","Hip rotators, core, shoulders","Punch-only combinations"],["Kickboxing Technique","Use the assigned round to rehearse learned kickboxing combinations at controlled intensity on a bag or in shadowboxing.","Use appropriate equipment and instruction for bag contact; prioritize posture and recovery of stance.","Overreaching, forcing kicks or striking through pain.","Glutes, obliques, shoulders","Shadowboxing"],["Knee-to-Wall Ankle Mobilization","Face a wall in a split stance. Move the front knee toward the wall while the heel stays down, then return.","Track the knee in the direction of the toes and adjust distance to a comfortable range.","Lifting the heel or rolling the foot inward.","Soleus, foot stabilizers","Supported ankle rocks"],["Landmine Single-Leg RDL","Hold the free end of a secured landmine, balance on one leg and hinge while the free leg reaches backward. Stand by extending the working hip.","Keep pelvis controlled and use the bar path for balance rather than twisting.","Opening the pelvis or squatting deeply instead of hinging.","Glute medius, grip, core","Supported single-leg hinge"],["Lateral Bound → Single-Leg Hop","Bound sideways from one leg to the other, stabilize, then perform a small single-leg hop and controlled landing.","Use modest distance and reset between sequences.","Adding the hop before balance is established.","Calves, adductors, trunk","Lateral bound and stick only"],["Lateral Hop & Stick","Hop sideways over a short distance and hold a balanced landing before resetting. Follow the prescribed single- or double-leg setup.","Land softly with hip and knee flexion.","Rushing the next hop or letting the knee collapse inward.","Glutes, calves, trunk","Step and stick"],["Lateral In-Out","Using a clear line or floor marker, step laterally in and out with quick small contacts.","Maintain low amplitude and a stable athletic stance.","Crossing feet unintentionally or reaching too far.","Glute medius, calves, hip flexors","Slow lateral steps"],["Lateral Speed Step → Stick","Perform a few quick lateral steps, then decelerate into a stable balanced stance and pause.","Control the final contact before reversing direction.","Sliding into the stop or letting the knee collapse.","Adductors, glutes, calves","Slow shuffle and stop"],["Lateral Step","From a stable athletic stance step to one side and bring the other foot along without crossing; return.","Maintain stance width and balanced foot contact.","Feet touching each other or leaning excessively.","Glute medius, adductors, calves","Supported side step"],["Lever Seated Reverse Fly","Adjust the reverse-fly machine so handles are near shoulder height. With chest supported and soft elbows, move the arms outward and back, then return.","Keep shoulders relaxed and range controlled.","Shrugging or swinging the trunk.","Rhomboids, middle trapezius, rotator cuff","Chest-supported rear-delt fly"],["Low Box Drop Landing","Step off a low stable box and land on both feet, absorbing impact through hips, knees and ankles. Hold the landing before resetting.","Start very low and aim for quiet stable contacts.","Jumping off for extra height or rebounding immediately.","Calves, hamstrings, core","Ground-level landing rehearsal"],["Lying Hamstring Curl","Lie on the machine with the pad against the lower legs and knees aligned with its pivot. Curl the heels toward the hips and lower slowly.","Keep pelvis supported and follow the machine setup.","Lifting the hips or jerking the stack.","Gastrocnemius, glutes","Seated leg curl"],["Machine Calf Raise","Set the machine so the forefeet are securely supported. Lower heels through a comfortable range, raise onto the balls of the feet, pause and lower.","Use steady foot alignment and controlled tempo.","Bouncing at the bottom or rolling ankles outward.","Soleus, foot stabilizers","Supported standing calf raise"],["Movement & Technique","Use the prescribed round for light movement, balance and previously learned techniques at a comfortable pace.","Reset stance and stay relaxed.","Turning a technique round into uncontrolled conditioning.","Core, calves, shoulders","Footwork only"],["Muay Thai Movement","Rehearse stance, steps and familiar controlled knee or kick motions without contact, returning to stance each time.","Keep balance and stay within the range learned with a coach.","Forcing rotation or practicing unfamiliar high kicks at speed.","Hip flexors, obliques, calves","Stance and knee-lift drill"],["Muay Thai Technique","Use a controlled round to rehearse previously learned Muay Thai combinations in the air or on suitable pads with instruction.","Prioritize technique, balance and safe setup over impact.","Striking without appropriate protection or forcing joint range.","Glutes, shoulders, trunk","Non-contact technique round"],["Open Book Rotation","Lie on your side with knees bent and arms extended forward. Open the top arm and rotate the upper trunk gently, then return.","Keep knees together and follow the hand with your gaze if comfortable.","Forcing the shoulder to the floor or rolling the hips open.","Obliques, shoulder girdle","Supported open book"],["Overhead Cable Triceps Extension","Face away from an appropriately positioned cable, hold the attachment overhead with elbows bent. Extend elbows and return slowly.","Brace and keep upper arms relatively steady.","Arching the back or flaring elbows to move excess weight.","Shoulder stabilizers, core","Rope pushdown"],["Overhead Med Ball Slam","Stand in a clear area with a non-bouncing slam ball. Raise it overhead, then use controlled whole-body movement to slam it down and reset.","Use a suitable ball and floor; avoid excessive spinal extension.","Using a bouncing ball or catching an uncontrolled rebound.","Lats, triceps, glutes, core","Light ball slam"],["Pogo Jumps","Stand with feet hip-width and perform small rhythmic ankle-driven jumps with soft knees.","Keep height low and contacts springy and quiet.","Turning each contact into a deep squat.","Foot stabilizers, quadriceps","Ankle bounces"],["Pogo → Lateral Stick","Make a few small pogo jumps, then hop sideways into a balanced landing and pause.","Keep the final landing controlled before restarting.","Adding distance before landing control is consistent.","Glutes, adductors, calves","Pogo then step and stick"],["Puppy Pose","From hands and knees walk hands forward while keeping hips above knees. Let the chest lower gently toward the floor.","Breathe into the ribs and keep neck comfortable.","Forcing the chest down or arching the lower back aggressively.","Lats, triceps, thoracic extensors","Hands on bench"],["Relaxed Breathing","Sit or lie comfortably and let breathing become slow and unforced, with gentle rib expansion and relaxed exhalation.","Keep shoulders and jaw relaxed.","Breath holding or forcing deep breaths to dizziness.","Diaphragm, intercostals","Supported seated breathing"],["Rope Triceps Pushdown","Face a high cable with rope attachment. Keep elbows near the torso, straighten the arms downward, then return under control.","Keep wrists comfortable and torso stable.","Using body weight to swing the rope or moving upper arms excessively.","Forearms, shoulder stabilizers","Straight-bar pushdown"],["Scapular Pull-Ups","Hang from a secure bar with straight elbows. Draw shoulder blades down to lift the body slightly, then return to the controlled hang.","Keep the movement small and elbows straight.","Bending the elbows or forcing the shoulders into discomfort.","Lats, lower trapezius, grip","Feet-assisted scapular pulls"],["Scapular Push-Up","Start in a straight-arm plank or on knees. Let shoulder blades move toward each other, then push the floor away to spread them.","Maintain straight elbows and steady trunk.","Bending elbows or sagging the hips.","Trapezius, core, shoulder stabilizers","Wall scapular push-up"],["Seated Compression Lift","Sit with legs extended and hands beside the thighs. Press hands down and lift the feet slightly, then lower with control.","Keep knees as straight as comfortably possible and avoid swinging.","Leaning back excessively to lift the feet.","Quadriceps, shoulder stabilizers","One-leg compression lift"],["Seated DB Shoulder Press","Sit with back supported, dumbbells near shoulders and wrists stacked. Press overhead through a comfortable path and lower slowly.","Brace without excessive back arch and keep feet supported.","Bouncing from the bottom or forcing the dumbbells together overhead.","Triceps, upper chest, core","Neutral-grip shoulder press"],["Seated Pike Compression Lift","Sit with both legs straight together in front, hands near the thighs. Lift both heels a little from the floor, then lower.","Keep the trunk controlled and choose hand placement that allows clean reps.","Using momentum or bending knees to hide lost compression.","Quadriceps, shoulder stabilizers","Single-leg pike lift"],["Seated Straddle Compression Lift","Sit with legs spread comfortably and hands on the floor between or beside the legs. Lift one or both heels as prescribed, then lower.","Keep knees oriented upward and maintain active compression.","Forcing a wide straddle or leaning backward to compensate.","Adductors, quadriceps, shoulder stabilizers","One-leg straddle lift"],["Short Accelerations","In a clear suitable area, start from a stable stance and accelerate smoothly over the prescribed short distance, then decelerate gradually.","Start submaximally and allow enough room to stop.","Maximal starts without preparation or abrupt braking on slippery ground.","Glutes, hamstrings, calves","Fast controlled march"],["Short-Lever Copenhagen Plank","Lie on your side with top knee supported on a padded stable bench and forearm below shoulder. Lift hips into a straight line, hold, then lower.","Keep support at the knee or lower thigh and pelvis level.","Using an unstable bench or forcing a long-lever version.","Obliques, glute medius, shoulder stabilizers","Side plank"],["Shoulder CARs","Stand tall and slowly circle one straight arm through comfortable overhead and behind-body range, rotating the shoulder naturally. Reverse the circle.","Keep ribs and pelvis steady; reduce range rather than force it.","Twisting the trunk or forcing the arm past a painful position.","Rotator cuff, scapular stabilizers","Smaller supported shoulder circles"],["Side Plank","Lie on one side with forearm under shoulder and legs stacked or staggered. Lift hips to align the body and hold with steady breathing.","Keep the shoulder active and pelvis square.","Sagging hips or rotating the chest toward the floor.","Glute medius, shoulder stabilizers","Bent-knee side plank"],["Side Plank Hip Adduction","Set up in a stable side plank and use a supported top leg as appropriate for the prescribed adduction variation. Draw the lower leg toward the upper leg and lower under control.","Use a short lever if needed and maintain pelvis alignment.","Dropping the hips or swinging the lower leg.","Obliques, shoulder stabilizers","Short-lever Copenhagen hold"],["Single-Leg Forward Hop & Stick","Stand on one leg, make a small hop forward and land on the same foot. Hold balance before resetting.","Keep distance modest and absorb landing through hip and knee.","Rebounding before stabilizing or allowing uncontrolled knee movement.","Glutes, calves, trunk","Forward step and stick"],["Single-Leg Vertical Jump & Stick","Stand on one leg and perform a small upward jump. Land on the same foot and stabilize before repeating.","Aim for a quiet landing rather than height.","Jumping too high for landing control.","Calves, glutes, core","Single-leg rise and balance"],["Split Stance Pogo","Stand in a short split stance and make low rhythmic bounces, maintaining the split position. Change lead leg as prescribed.","Keep both contacts light and trunk stable.","Using a deep lunge on every bounce.","Quadriceps, glutes, calves","Stationary split-stance calf bounce"],["Stance Control & Direction Change","Rehearse short forward, backward and lateral steps from the chosen stance, pausing in balance before changing direction.","Maintain stance width and coordinated footwork.","Crossing feet or changing direction before control is regained.","Glute medius, calves, core","Slow planned directions"],["Step & Pivot","From a stable stance take a small step, then turn on the ball of the foot with the hips and torso following naturally. Return to stance.","Let the foot turn with the knee rather than twisting on a planted foot.","Forcing a pivot on a fixed foot.","Hip rotators, calves, trunk","Small angle pivot"],["Suitcase / Farmer / Front Rack Carry","Choose the prescribed carry: one weight at the side, two at the sides, or secured weights in front-rack position. Walk the distance with upright posture and set weights down safely.","Keep load and exact carry variation consistent for comparisons.","Leaning, rushing steps or mixing different carry variants as the same record.","Grip, obliques, shoulders, glutes","Lighter carry; shorter distance"],["Supported Pancake Stretch","Sit in a comfortable straddle with hands or forearms on a support. Hinge forward from the hips and breathe.","Keep knees facing upward and adjust width to available mobility.","Forcing the torso flat or rounding aggressively.","Hamstrings, spinal stabilizers","Higher support"],["Thoracic Rotation","Start in a supported seated or quadruped position, rotate the upper trunk gently to one side, then return and alternate.","Keep pelvis stable and move through comfortable upper-back range.","Forcing motion through the lower back.","Obliques, scapular muscles","Seated rotation"],["Thread the Needle","Start on hands and knees. Slide one arm under the other and rotate the upper trunk gently, then return.","Keep hips mostly centered and neck relaxed.","Putting excessive pressure on the shoulder or twisting the hips.","Obliques, posterior shoulder","Smaller reach"],["Toe Pulls or Controlled Kick-Ups","For toe pulls, use a stable chest-to-wall handstand and briefly unload toes without losing alignment. For kick-ups, practice only a previously learned controlled entry with a safe exit and suitable supervision.","Keep shoulders elevated and use a clear safe practice area.","Attempting unsupported balance before learning a safe exit or kicking aggressively.","Triceps, core, shoulder stabilizers","Wall handstand"],["Wall Weight Shifts","From a controlled wall-supported handstand, shift body weight slightly toward one hand and back to center, then alternate.","Keep both hands grounded initially and shoulders active.","Trying to lift a hand before balance is controlled.","Triceps, serratus, core","Wall-supported plank shifts"],["Weighted Bear Crawl","Start in a stable bear position with knees hovering. Use the specified secure load setup and crawl slowly with opposite hand and foot moving together.","Keep knees low and trunk steady; choose a load that does not shift.","Letting an unsecured weight move or twisting the pelvis.","Shoulders, hip flexors, quadriceps","Unloaded bear crawl"],["World’s Greatest Stretch","Step into a comfortable long lunge with hands supported. Rotate the upper trunk toward the front leg, reaching one arm upward, then return and switch.","Keep the front foot grounded and use a supported range.","Forcing hip depth or twisting the front knee.","Adductors, thoracic muscles, glutes","Supported lunge rotation"],["Wrist Conditioning","Warm wrists with comfortable circles, open and close hands, then add gentle supported weight shifts if tolerated.","Increase load gradually and keep discomfort-free range.","Loading cold wrists abruptly or forcing extension.","Forearm flexors and extensors","Wall-supported wrist shifts"],["Wrist Flexion & Extension Rocks","From hands and knees or at a wall, gently shift body weight forward and backward over supported hands. Adjust hand direction and load for comfortable flexion or extension work.","Keep shifts slow and reduce pressure if symptoms appear.","Forcing wrist angles or leaning all body weight into a painful position.","Forearm flexors and extensors","Wall-supported rocks"]].map(([name,description,cue,error,secondary,variants])=>[exerciseKeyForName(name),Object.freeze({description,cue,error,secondary,variants,illustration:null})]))});
