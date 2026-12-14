// ASCEND 2.1 — public-safe workout templates; no personal logs or health details.
// name | sets | target | rest seconds | mode | group (optional)
const make=(block,lines)=>lines.trim().split('\n').map(l=>{let [name,sets,target,rest='0',mode='reps',group='']=l.split('|');return {block,name,sets:+sets,target,rest:+rest,mode,group}});
const W=(id,title,category,minutes,description,blocks)=>({id,title,category,minutes,description,exercises:blocks.flatMap(([b,l])=>make(b,l)).map((e,i)=>({...e,id:`${id}-${i+1}`}))});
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
