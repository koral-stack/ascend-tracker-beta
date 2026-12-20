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
W('restore-a','RESTORE A','Mobility',15,'Lower body · Hips · Ankles', [['Mobility',`90/90 Hip Switch|2|6/side|0|side
Adductor Rockback|1|10/side|0|side
Cossack Squat|1|6/side|0|side
Couch Stretch|1|45 sec/side|0|timeSide
Half-Kneeling Hamstring Stretch|1|45 sec/side|0|timeSide
Knee-to-Wall Ankle Mobilization|2|8/side|0|side
Deep Squat Hold|2|30 sec|0|time`]]),
W('restore-b','RESTORE B','Mobility',15,'Upper body · Thoracic spine · Wrists',[['Mobility',`Cat-Cow|1|8
Thread the Needle|1|6/side|0|side
Open Book Rotation|1|6/side|0|side
Shoulder CARs|1|5/side|0|side
Wall Slides|2|10
Puppy Pose|2|30 sec|0|time
Dead Hang|2|20–30 sec|0|time
Wrist Flexion & Extension Rocks|1|60–120 sec|0|time`]]),
W('restore-c','RESTORE C','Mobility',20,'Active flexibility · Stability',[['Mobility & strength',`Hip CARs|1|5/side|0|side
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
