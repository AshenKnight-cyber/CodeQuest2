import type {
  BossQuestion,
  ChapterDefinition,
  ChapterId,
  WorldRegion,
} from '../types/game';

export const CHAPTERS: ChapterDefinition[] = [
  {
    id: 'chapter-1',
    order: 1,
    title: 'The Kingdom of Logic',
    topic: 'Python Conditional Statements',
    subtitle: 'if / elif / else, Boolean logic & nested decisions',
    mapImage: '/src/assets/images/world_map_parchment_1795674850883.jpg',
    mapAlt: 'Illustrated fantasy world map showing five regions of the Kingdom of Logic',
    svgPathD:
      'M 130 281 C 205 260, 245 210, 320 225 C 395 240, 440 275, 510 253 C 585 230, 625 160, 700 152 C 775 144, 825 210, 890 219',
  },
  {
    id: 'chapter-2',
    order: 2,
    title: 'The Endless Forest',
    topic: 'Python Loops',
    subtitle: 'for loops, range(), while cycles & nested loops',
    mapImage: '/src/assets/images/endless_forest_map_parchment_1795684397151.jpg',
    mapAlt: 'Illustrated fantasy world map showing five regions of The Endless Forest',
    svgPathD:
      'M 130 253 C 205 320, 275 360, 350 354 C 425 348, 465 305, 540 298 C 610 292, 640 175, 700 152 C 765 130, 815 245, 860 292',
  },
];

export const WORLD_REGIONS: WorldRegion[] = [
  {
    id: 'world-1',
    chapterId: 'chapter-1',
    order: 1,
    name: 'The Gate of Beginnings',
    topic: 'if & else Statements',
    shortTopic: 'if / else',
    storySummary:
      'An ancient iron gate blocks the entrance to the Kingdom of Logic. Learn how Python checks True or False conditions to unlock the path.',
    mapPos: { x: 13, y: 50 },
    simulatorId: 'gate',
    lessons: [
      {
        id: 'w1-l1',
        title: 'What Is a Condition?',
        storyNote:
          'You stand before the silent Gate of Beginnings. Engraved in the stone is the first spell of the Code of Choices.',
        explanation:
          'A condition is a yes-or-no question that Python answers with either True or False. An if statement runs its indented code ONLY when that condition is True.',
        keyTakeaway:
          'Always end an if line with a colon (:) and indent the lines inside it by 4 spaces.',
        code: `has_key = True\n\nif has_key:\n    print("Gate unlocked!")`,
        outputLabel: 'Output: Gate unlocked!',
        diagramType: 'if-basic',
      },
      {
        id: 'w1-l2',
        title: 'Two Paths with else, and = vs ==',
        storyNote:
          'What happens if your pocket is empty? The Gate needs a fallback plan—and a careful distinction between storing and comparing.',
        explanation:
          'Add else: to tell Python what to do when the if condition is False. Remember: a single = stores a value (coins = 10), while double == compares two values (coins == 10).',
        keyTakeaway:
          'Indentation groups lines into a block. Everything indented under if runs on True; everything under else runs on False.',
        code: `coins = 10\n\nif coins == 10:\n    print("Exact toll paid!")\nelse:\n    print("Not enough gold.")`,
        outputLabel: 'Output: Exact toll paid!',
        diagramType: 'if-else-indent',
      },
    ],
    challenges: [
      {
        id: 'w1-c1',
        worldId: 'world-1',
        kind: 'choose-code',
        kindLabel: 'Choose the Correct Code',
        title: 'Unlock the Bronze Gate',
        storyPrompt:
          'You found the bronze key! Pick the valid Python if statement that opens the gate when has_key is True.',
        options: [
          {
            id: 'b',
            label: 'if has_key\n    print("Gate opens!")',
            isCode: true,
            wrongExplanation:
              'Almost! In Python, every if line must end with a colon (:) before the indented block begins.',
          },
          {
            id: 'a',
            label: 'if has_key:\n    print("Gate opens!")',
            isCode: true,
          },
          {
            id: 'c',
            label: 'if has_key:\nprint("Gate opens!")',
            isCode: true,
            wrongExplanation:
              'Look at the second line: print("Gate opens!") is not indented! Python requires 4 spaces of indentation to know which lines belong inside the if block.',
          },
          {
            id: 'd',
            label: 'if has_key = True:\n    print("Gate opens!")',
            isCode: true,
            wrongExplanation:
              'Watch out for = vs ==! A single = stores a value and causes a syntax error inside an if condition. Use == (or simply if has_key:).',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Spot on! Ending the if line with a colon (:) and indenting the body by 4 spaces makes Python execute print("Gate opens!").',
        conceptHint: 'Check both the colon (:) at the end of the if line and 4-space indentation.',
        xpReward: 45,
      },
      {
        id: 'w1-c2',
        worldId: 'world-1',
        kind: 'predict-output',
        kindLabel: 'Predict the Output',
        title: 'The Guard’s Torch Check',
        storyPrompt:
          'Before crossing the drawbridge, the gatekeeper checks your lantern level. What does Python print?',
        codeSnippet: `torches = 0\n\nif torches > 0:\n    print("Bridge is lit!")\nelse:\n    print("Light a torch first.")`,
        options: [
          {
            id: 'b',
            label: 'Bridge is lit!',
            wrongExplanation:
              'Check the value of torches: it is 0. Is 0 > 0 True? No! 0 is equal to 0, not greater than 0, so Python takes the else branch.',
          },
          {
            id: 'c',
            label: 'Both lines are printed',
            wrongExplanation:
              'In an if/else statement, Python NEVER runs both branches. It picks exactly one path.',
          },
          {
            id: 'a',
            label: 'Light a torch first.',
          },
          {
            id: 'd',
            label: 'Nothing is printed',
            wrongExplanation:
              'Because there is an else branch, Python always runs the else block whenever the if condition is False.',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Correct! Since 0 > 0 is False, Python skips the if block and executes the else block: "Light a torch first."',
        conceptHint: 'Ask yourself: is 0 strictly greater than 0?',
        xpReward: 45,
      },
      {
        id: 'w1-c3',
        worldId: 'world-1',
        kind: 'set-variables',
        kindLabel: 'Change Variables to Win',
        title: 'Open the Portcullis Mechanism',
        storyPrompt:
          'Adjust the variables below so that Python runs open_portcullis() and prints "Passage clear!"',
        variablePuzzle: {
          codeTemplate: (vars) => [
            `has_key = ${vars.has_key ? 'True' : 'False'}`,
            `bridge_weight = ${Number(vars.bridge_weight)}`,
            '',
            'if has_key:',
            '    if bridge_weight <= 100:',
            '        print("Passage clear!")',
            '    else:',
            '        print("Too heavy for bridge!")',
            'else:',
            '    print("Need key first!")',
          ],
          controls: [
            { name: 'has_key', label: 'has_key', type: 'boolean', defaultValue: false },
            {
              name: 'bridge_weight',
              label: 'bridge_weight',
              type: 'number',
              defaultValue: 130,
              min: 60,
              max: 160,
              step: 10,
              unit: ' lbs',
            },
          ],
          targetDescription: 'Target Output: Passage clear!',
          evaluate: (vars) => {
            const hasKey = Boolean(vars.has_key);
            const weight = Number(vars.bridge_weight);
            if (!hasKey) {
              return {
                passed: false,
                actualOutput: 'Need key first!',
                feedback:
                  'has_key is False, so Python jumped straight to the else branch. Toggle has_key to True first!',
              };
            }
            if (weight > 100) {
              return {
                passed: false,
                actualOutput: 'Too heavy for bridge!',
                feedback: `has_key is True, but ${weight} <= 100 is False! Lower bridge_weight to 100 or less.`,
              };
            }
            return {
              passed: true,
              actualOutput: 'Passage clear!',
              feedback: `Great job! has_key is True and ${weight} <= 100 is True, opening the portcullis!`,
            };
          },
        },
        successExplanation:
          'Brilliant! You satisfied both checks and unlocked the Gate of Beginnings!',
        conceptHint: 'You need has_key = True and bridge_weight at or below 100.',
        xpReward: 60,
      },
    ],
  },

  {
    id: 'world-2',
    chapterId: 'chapter-1',
    order: 2,
    name: 'The Forest of Choices',
    topic: 'if, elif & else Chains',
    shortTopic: 'if / elif / else',
    storySummary:
      'Deep in the Whispering Woods, trails split into three directions. Master elif chains so your adventurer always picks the wisest route.',
    mapPos: { x: 32, y: 40 },
    simulatorId: 'forest',
    lessons: [
      {
        id: 'w2-l1',
        title: 'Multiple Paths with elif',
        storyNote:
          'Two choices are not enough when three forest trails stretch before you.',
        explanation:
          'Use elif (short for "else if") to check extra conditions in order from top to bottom. If none of the if or elif checks are True, the final else runs.',
        keyTakeaway:
          'You can have as many elif branches as you need between if and else.',
        code: `weather = "rain"\n\nif weather == "sunny":\n    print("Take high ridge")\nelif weather == "rain":\n    print("Walk under canopy")\nelse:\n    print("Rest in cabin")`,
        outputLabel: 'Output: Walk under canopy',
        diagramType: 'elif-chain',
      },
      {
        id: 'w2-l2',
        title: 'The First-Match Rule',
        storyNote:
          'An ancient owl whispers a crucial secret: order matters in an elif chain!',
        explanation:
          'Python checks conditions top-to-bottom and stops at the VERY FIRST one that is True. Even if a lower elif is also true, Python skips it completely.',
        keyTakeaway:
          'Put your highest or most specific conditions first in an if/elif/else chain.',
        code: `berries = 12\n\nif berries >= 10:\n    print("Full feast!")\nelif berries >= 5:\n    print("Quick snack")\nelse:\n    print("Forage more")`,
        outputLabel: 'Output: Full feast! (elif is skipped)',
        diagramType: 'first-match',
      },
    ],
    challenges: [
      {
        id: 'w2-c1',
        worldId: 'world-2',
        kind: 'identify-branch',
        kindLabel: 'Identify Executing Branch',
        title: 'Which Forest Trail Runs?',
        storyPrompt:
          'Your energy is 85. Trace from top to bottom—which branch does Python execute?',
        codeSnippet: `energy = 85\n\nif energy >= 80:\n    print("Sprint across river")\nelif energy >= 50:\n    print("Walk steady trail")\nelse:\n    print("Rest by oak tree")`,
        options: [
          {
            id: 'b',
            label: 'Both if and elif branches',
            wrongExplanation:
              'Remember the First-Match Rule! Even though 85 >= 50 is also true, Python stops as soon as the first True branch (energy >= 80) finishes.',
          },
          { id: 'a', label: 'Only the if branch: "Sprint across river"' },
          {
            id: 'c',
            label: 'Only the elif branch: "Walk steady trail"',
            wrongExplanation:
              'Python checks energy >= 80 first. Since 85 >= 80 is True, it never reaches elif.',
          },
          {
            id: 'd',
            label: 'Only the else branch: "Rest by oak tree"',
            wrongExplanation:
              'else only runs if EVERY earlier condition is False. Here, 85 >= 80 is True.',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Exactly right! 85 >= 80 is True on the very first check, so Python prints "Sprint across river" and skips elif and else.',
        conceptHint: 'Start at the top and stop at the very first True condition.',
        xpReward: 55,
      },
      {
        id: 'w2-c2',
        worldId: 'world-2',
        kind: 'fill-line',
        kindLabel: 'Complete Missing Line',
        title: 'Fix the River Crossing Spell',
        storyPrompt:
          'You want to take the boat when you have no bridge (has_bridge is False) AND river_depth <= 4. Which line belongs in the blank?',
        codeSnippet: `has_bridge = False\nriver_depth = 3\n\nif has_bridge:\n    print("Cross bridge")\n_______________________\n    print("Wade safely")\nelse:\n    print("Build a raft")`,
        options: [
          {
            id: 'b',
            label: 'else if river_depth <= 4:',
            isCode: true,
            wrongExplanation:
              'Close! Some languages use "else if", but Python always spells it as one keyword: elif.',
          },
          {
            id: 'c',
            label: 'elif river_depth <= 4',
            isCode: true,
            wrongExplanation:
              'Don’t forget the colon (:) at the end of an elif line!',
          },
          {
            id: 'd',
            label: 'else river_depth <= 4:',
            isCode: true,
            wrongExplanation:
              'else never takes a condition—it catches everything else. Use elif when you want to test another condition.',
          },
          { id: 'a', label: 'elif river_depth <= 4:', isCode: true },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Well done! elif river_depth <= 4: uses Python’s exact keyword and colon syntax.',
        conceptHint: 'Python spells "else if" as elif and ends every condition with a colon.',
        xpReward: 55,
      },
    ],
  },

  {
    id: 'world-3',
    chapterId: 'chapter-1',
    order: 3,
    name: 'The Logic Dungeon',
    topic: 'and, or & not Operators',
    shortTopic: 'and / or / not',
    storySummary:
      'Beneath the mountains lie ancient rune locks that demand combinations of conditions. Master Boolean logic to disarm dungeon traps.',
    mapPos: { x: 51, y: 45 },
    simulatorId: 'dungeon',
    lessons: [
      {
        id: 'w3-l1',
        title: 'Combining Rules with and & or',
        storyNote:
          'Dungeon vaults rarely rely on a single lock—some need BOTH runes, while others accept EITHER one.',
        explanation:
          'Use and when BOTH conditions must be True. Use or when AT LEAST ONE condition needs to be True.',
        keyTakeaway:
          'True and False → False.  True or False → True.',
        code: `has_torch = True\nhas_shield = False\n\nif has_torch or has_shield:\n    print("Ready to scout!")`,
        outputLabel: 'Output: Ready to scout!',
        diagramType: 'boolean-and-or',
      },
      {
        id: 'w3-l2',
        title: 'Flipping Truth with not',
        storyNote:
          'A pressure plate glows red when a trap is armed. You only want to step forward when the trap is NOT active.',
        explanation:
          'The not operator flips a Boolean value: not True becomes False, and not False becomes True. It reads just like plain English!',
        keyTakeaway:
          'You can combine comparisons and Boolean operators: if keys >= 2 and not trap_armed:',
        code: `trap_armed = False\n\nif not trap_armed:\n    print("Safe to step!")`,
        outputLabel: 'Output: Safe to step!',
        diagramType: 'boolean-not',
      },
    ],
    challenges: [
      {
        id: 'w3-c1',
        worldId: 'world-3',
        kind: 'find-bug',
        kindLabel: 'Find the Incorrect Condition',
        title: 'Disarm the Spike Hallway',
        storyPrompt:
          'The hallway should ONLY open when the player has a key AND the spikes are NOT raised. Spot why this dungeon spell is buggy!',
        codeSnippet: `has_key = True\nspikes_up = True\n\nif has_key or not spikes_up:\n    print("Safe to enter!")`,
        options: [
          {
            id: 'b',
            label: 'not spikes_up is invalid Python syntax',
            wrongExplanation:
              'not spikes_up is completely valid Python! The real bug is the word "or": because has_key is True, True or False evaluates to True and sends you into the spikes!',
          },
          {
            id: 'c',
            label: 'The print line has too many spaces',
            wrongExplanation:
              '4 spaces of indentation is standard Python. Look at the Boolean operator combining has_key and not spikes_up.',
          },
          {
            id: 'a',
            label: 'It uses "or" instead of "and", so it opens even when spikes_up is True!',
          },
          {
            id: 'd',
            label: 'has_key should be written as has_key = True',
            wrongExplanation:
              'Inside an if statement, using = causes a syntax error. The bug is using "or" when BOTH safety rules must hold.',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Sharp eye! Using "or" meant True or False became True—opening the door into active spikes! Changing "or" to "and" makes sure BOTH rules are satisfied.',
        conceptHint: 'Evaluate: True or (not True) → True or False → ?',
        xpReward: 65,
      },
      {
        id: 'w3-c2',
        worldId: 'world-3',
        kind: 'set-variables',
        kindLabel: 'Change Variables to Win',
        title: 'Align the Dungeon Vault Switches',
        storyPrompt:
          'Configure the switches so the vault unlocks and prints "Treasure claimed!"',
        variablePuzzle: {
          codeTemplate: (vars) => [
            `gold_seal = ${vars.gold_seal ? 'True' : 'False'}`,
            `silver_seal = ${vars.silver_seal ? 'True' : 'False'}`,
            `alarm_on = ${vars.alarm_on ? 'True' : 'False'}`,
            '',
            'if (gold_seal or silver_seal) and not alarm_on:',
            '    print("Treasure claimed!")',
            'else:',
            '    print("Vault stays locked.")',
          ],
          controls: [
            { name: 'gold_seal', label: 'gold_seal', type: 'boolean', defaultValue: false },
            { name: 'silver_seal', label: 'silver_seal', type: 'boolean', defaultValue: false },
            { name: 'alarm_on', label: 'alarm_on', type: 'boolean', defaultValue: true },
          ],
          targetDescription: 'Target Output: Treasure claimed!',
          evaluate: (vars) => {
            const g = Boolean(vars.gold_seal);
            const s = Boolean(vars.silver_seal);
            const alarm = Boolean(vars.alarm_on);
            if ((g || s) && !alarm) {
              return {
                passed: true,
                actualOutput: 'Treasure claimed!',
                feedback:
                  'Victory! At least one seal is True (satisfying OR) and not alarm_on is True (since alarm_on is False)!',
              };
            }
            if (alarm) {
              return {
                passed: false,
                actualOutput: 'Vault stays locked.',
                feedback:
                  'alarm_on is True, so not alarm_on becomes False! Turn alarm_on to False so the AND condition can pass.',
              };
            }
            return {
              passed: false,
              actualOutput: 'Vault stays locked.',
              feedback:
                'Both gold_seal and silver_seal are False, so (gold_seal or silver_seal) is False. Activate at least one seal!',
            };
          },
        },
        successExplanation:
          'Masterful Boolean logic! You combined or, and, and not to unlock the dungeon vault.',
        conceptHint: 'You need at least one seal True AND alarm_on set to False.',
        xpReward: 70,
      },
    ],
  },

  {
    id: 'world-4',
    chapterId: 'chapter-1',
    order: 4,
    name: 'The Nested Realms',
    topic: 'Nested if Statements',
    shortTopic: 'Nested if',
    storySummary:
      'High above the clouds floats the Arcane Tower, guarded by concentric magical barriers. Learn to trace conditionals inside other conditionals.',
    mapPos: { x: 70, y: 27 },
    simulatorId: 'tower',
    lessons: [
      {
        id: 'w4-l1',
        title: 'An if Inside Another if',
        storyNote:
          'The Floating Tower checks your secret password first—and only if you pass does it inspect your wand’s power.',
        explanation:
          'A nested if is an if statement placed inside the indented body of another if statement. Each nested layer adds 4 more spaces of indentation (4 spaces, then 8 spaces).',
        keyTakeaway:
          'The inner if ONLY runs if the outer if condition is True.',
        code: `has_pass = True\nlevel = 5\n\nif has_pass:\n    if level >= 4:\n        print("Enter inner sanctum")`,
        outputLabel: 'Output: Enter inner sanctum',
        diagramType: 'nested-layers',
      },
      {
        id: 'w4-l2',
        title: 'Tracing Indentation Levels',
        storyNote:
          'When an else appears inside a nested block, how do you know which if it belongs to?',
        explanation:
          'Look vertically at the indentation! An else always pairs with the if directly above it at the EXACT same indentation level.',
        keyTakeaway:
          'Outer if at 0 spaces pairs with outer else at 0 spaces. Inner if at 4 spaces pairs with inner else at 4 spaces.',
        code: `has_pass = True\nlevel = 2\n\nif has_pass:\n    if level >= 4:\n        print("Sanctum open")\n    else:\n        print("Train more first")\nelse:\n    print("Pass required")`,
        outputLabel: 'Output: Train more first',
        diagramType: 'nested-trace',
      },
    ],
    challenges: [
      {
        id: 'w4-c1',
        worldId: 'world-4',
        kind: 'predict-output',
        kindLabel: 'Predict the Output',
        title: 'Trace the Tower Ward',
        storyPrompt:
          'Follow the indentation carefully when cloak_ready is False and magic is 99. What prints?',
        codeSnippet: `cloak_ready = False\nmagic = 99\n\nif cloak_ready:\n    if magic >= 50:\n        print("Portal opens")\n    else:\n        print("Low magic")\nelse:\n    print("Wear your cloak")`,
        options: [
          {
            id: 'b',
            label: 'Portal opens',
            wrongExplanation:
              'Even though magic is 99, Python checks the outer if (cloak_ready) first. Since cloak_ready is False, the inner if is never reached!',
          },
          { id: 'a', label: 'Wear your cloak' },
          {
            id: 'c',
            label: 'Low magic',
            wrongExplanation:
              'Notice "Low magic" is inside the 4-space inner else. Because the outer if was False, Python skipped the entire inner block and jumped to the outer else.',
          },
          {
            id: 'd',
            label: 'Nothing is printed',
            wrongExplanation:
              'There is an outer else aligned at 0 spaces with "if cloak_ready:", so Python prints "Wear your cloak".',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Excellent tracing! Because the outer condition was False, Python skipped lines 5–8 completely and executed the outer else.',
        conceptHint: 'Check the outer if first. If it is False, skip everything indented inside it.',
        xpReward: 75,
      },
      {
        id: 'w4-c2',
        worldId: 'world-4',
        kind: 'identify-branch',
        kindLabel: 'Identify Executing Branch',
        title: 'The Floating Library Door',
        storyPrompt:
          'You know the secret word (knows_word = True), and you carry 1 crystal (crystals = 1). Which message appears?',
        codeSnippet: `knows_word = True\ncrystals = 1\n\nif knows_word:\n    if crystals >= 3:\n        print("Grand Hall")\n    elif crystals >= 1:\n        print("Study Room")\n    else:\n        print("No crystals")\nelse:\n    print("Wrong word")`,
        options: [
          {
            id: 'b',
            label: 'Grand Hall',
            wrongExplanation:
              'crystals is 1, and 1 >= 3 is False, so Python moves from the inner if to the inner elif.',
          },
          {
            id: 'c',
            label: 'No crystals',
            wrongExplanation:
              'Look at the inner elif: crystals >= 1. Since 1 >= 1 is True, Python runs "Study Room" and skips "No crystals".',
          },
          { id: 'a', label: 'Study Room' },
          {
            id: 'd',
            label: 'Wrong word',
            wrongExplanation:
              'knows_word is True, so Python enters the outer if block and skips the outer else.',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Spot on! knows_word is True → enters inner chain → 1 >= 3 is False → 1 >= 1 is True → prints "Study Room"!',
        conceptHint: 'Enter the outer if, then walk down the inner if/elif/else chain.',
        xpReward: 75,
      },
    ],
  },

  {
    id: 'world-5',
    chapterId: 'chapter-1',
    order: 5,
    name: 'The Crystal Citadel',
    topic: 'Final Boss: Guardian of Chaos',
    shortTopic: 'Final Boss',
    storySummary:
      'At the summit of the realm awaits the Guardian of Chaos. Combine every conditional skill you have learned to restore the Crystal of Decisions!',
    mapPos: { x: 89, y: 39 },
    simulatorId: 'citadel',
    isBossWorld: true,
    lessons: [
      {
        id: 'w5-l1',
        title: 'Preparing for the Guardian of Chaos',
        storyNote:
          'Before stepping into the Boss Arena, review the four pillars of Python conditionals.',
        explanation:
          'You now command if/else decisions, elif first-match chains, Boolean and/or/not combinations, and nested indentation layers. Test the Citadel Pedestal simulator, then confront the Guardian!',
        keyTakeaway:
          'Trace slowly: evaluate comparisons first, then not, then and, then or—and follow indentation carefully.',
        code: `shards = 4\nshield = True\n\nif shards >= 4 and shield:\n    print("Strike the Chaos Core!")\nelse:\n    print("Defend and regroup!")`,
        outputLabel: 'Output: Strike the Chaos Core!',
        diagramType: 'citadel-review',
      },
    ],
    challenges: [],
  },

  // ============================================================================
  // CHAPTER 2: THE ENDLESS FOREST (Python Loops)
  // ============================================================================
  {
    id: 'forest-1',
    chapterId: 'chapter-2',
    order: 1,
    name: 'The Path of Repetition',
    topic: 'for Loops, Lists & Strings',
    shortTopic: 'for loops',
    storySummary:
      'Beyond the Crystal Citadel lies The Endless Forest, where ancient stepping trails repeat in rhythmic harmony. Master for loops to walk lists and strings without repeating yourself.',
    mapPos: { x: 13, y: 45 },
    simulatorId: 'loop_path',
    lessons: [
      {
        id: 'f1-l1',
        title: 'Why Loops Matter & for Loops',
        storyNote:
          'Carving the same spell five times by hand wastes precious magic. A loop lets Python repeat an action automatically for every item in a collection.',
        explanation:
          'A for loop visits each item in a list one by one. The loop variable (like rune) automatically holds the current item during each pass through the indented block.',
        keyTakeaway:
          'Write: for item in collection: — end the line with a colon (:) and indent the repeated body by 4 spaces.',
        code: `runes = ["Oak", "Moss", "Fern"]\n\nfor rune in runes:\n    print("Lighting", rune)`,
        outputLabel: 'Output: Lighting Oak / Lighting Moss / Lighting Fern',
        diagramType: 'for-list',
      },
      {
        id: 'f1-l2',
        title: 'Looping Through Strings & Loop Variables',
        storyNote:
          'Even a single enchanted word hides separate letters waiting to be read one rune at a time.',
        explanation:
          'Strings work just like lists in a for loop! Python picks each character from left to right and stores it inside your loop variable on every turn.',
        keyTakeaway:
          'Use your loop variable inside the indented body so each repetition works on the new item!',
        code: `word = "LOOP"\n\nfor letter in word:\n    print(letter)`,
        outputLabel: 'Output: L / O / O / P (one per line)',
        diagramType: 'for-list',
      },
    ],
    challenges: [
      {
        id: 'f1-c1',
        worldId: 'forest-1',
        kind: 'choose-code',
        kindLabel: 'Choose the Correct Code',
        title: 'Awaken the Forest Gems',
        storyPrompt:
          'You carry a list called gems = ["Ruby", "Jade"]. Pick the valid Python for loop that prints each gem.',
        options: [
          {
            id: 'b',
            label: 'for gem in gems\n    print(gem)',
            isCode: true,
            wrongExplanation:
              'Almost there! Just like if statements, every for loop header must end with a colon (:).',
          },
          {
            id: 'a',
            label: 'for gem in gems:\n    print(gem)',
            isCode: true,
          },
          {
            id: 'c',
            label: 'for gem in gems:\nprint(gem)',
            isCode: true,
            wrongExplanation:
              'Check the indentation! print(gem) needs 4 spaces of indentation so Python knows it belongs inside the loop.',
          },
          {
            id: 'd',
            label: 'for gems in gem:\n    print(gem)',
            isCode: true,
            wrongExplanation:
              'Look closely at the order: Python writes for <loop_variable> in <list_name>:, not the other way around!',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Spot on! for gem in gems: with 4-space indentation visits "Ruby" first and "Jade" second.',
        conceptHint: 'Syntax pattern: for variable in list_name: followed by a 4-space indented block.',
        xpReward: 50,
      },
      {
        id: 'f1-c2',
        worldId: 'forest-1',
        kind: 'predict-output',
        kindLabel: 'Predict the Output',
        title: 'Whispering Letters on the Trail',
        storyPrompt:
          'An ancient signpost glows with the word "PATH". What does Python print?',
        codeSnippet: `trail = "PATH"\n\nfor ch in trail:\n    print(ch)`,
        options: [
          {
            id: 'b',
            label: 'PATH on a single line',
            wrongExplanation:
              'Because print(ch) runs once for each character inside the loop, Python prints 4 separate lines: P, A, T, then H.',
          },
          {
            id: 'c',
            label: 'trail four times',
            wrongExplanation:
              'ch holds each character from the string "PATH", not the variable name "trail".',
          },
          {
            id: 'a',
            label: 'P, then A, then T, then H (4 lines)',
          },
          {
            id: 'd',
            label: 'Only P (the first letter)',
            wrongExplanation:
              'A for loop keeps repeating until every character in the string has been visited.',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Exactly right! Looping over a 4-letter string runs the indented body 4 times, once per character.',
        conceptHint: 'Count the letters in "PATH" — each letter gets its own pass through the loop.',
        xpReward: 50,
      },
      {
        id: 'f1-c3',
        worldId: 'forest-1',
        kind: 'find-bug',
        kindLabel: 'Knowledge Check · Spot the Bug',
        title: 'The Forgotten Loop Variable',
        storyPrompt:
          'A young mage wanted to greet both trees ("Pine" and "Birch"), but the spell printed "Pine" twice! Why?',
        codeSnippet: `trees = ["Pine", "Birch"]\n\nfor tree in trees:\n    print("Hello", "Pine")`,
        options: [
          {
            id: 'b',
            label: 'Lists in Python can only hold one item',
            wrongExplanation:
              'Lists can hold any number of items! Look inside print(...) on line 4.',
          },
          {
            id: 'c',
            label: 'The loop variable should be named i',
            wrongExplanation:
              'You can name a loop variable anything clear like tree or item—as long as you actually use it inside the loop!',
          },
          {
            id: 'a',
            label: 'Line 4 prints the fixed string "Pine" instead of the loop variable tree',
          },
          {
            id: 'd',
            label: 'for loops do not work with strings inside lists',
            wrongExplanation:
              'for loops work great on lists of strings! The only mistake is ignoring the variable tree inside print().',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Great catch! Using print("Hello", tree) instead of hardcoding "Pine" makes each iteration print the current tree.',
        conceptHint: 'Compare the loop variable name on line 3 with what line 4 actually prints.',
        xpReward: 60,
      },
    ],
  },

  {
    id: 'forest-2',
    chapterId: 'chapter-2',
    order: 2,
    name: 'The River of Numbers',
    topic: 'range(stop), start & step',
    shortTopic: 'range()',
    storySummary:
      'Glowing stepping stones span the River of Numbers. Learn range(stop), range(start, stop), and range(start, stop, step) so you never step short or miss a bank.',
    mapPos: { x: 35, y: 63 },
    simulatorId: 'loop_range',
    lessons: [
      {
        id: 'f2-l1',
        title: 'Counting with range(stop) & range(start, stop)',
        storyNote:
          'Sometimes you want to repeat a spell a specific number of times rather than over a list.',
        explanation:
          'range(4) gives 0, 1, 2, 3 (four numbers starting at 0 and stopping BEFORE 4). range(1, 5) starts at 1 and stops BEFORE 5, giving 1, 2, 3, 4.',
        keyTakeaway:
          'The stop number is NEVER included! Count iterations with (stop - start) when step is 1.',
        code: `for stone in range(1, 5):\n    print("Step", stone)`,
        outputLabel: 'Output: Step 1 / Step 2 / Step 3 / Step 4',
        diagramType: 'range-stones',
      },
      {
        id: 'f2-l2',
        title: 'Stepping Stones & Common range() Mistakes',
        storyNote:
          'Need to leap across every second stone—or count backward across a waterfall?',
        explanation:
          'A third argument sets the step: range(2, 10, 2) gives 2, 4, 6, 8. Common mistake: range(5, 1) produces ZERO steps unless you give a negative step like range(5, 1, -1).',
        keyTakeaway:
          'range(start, stop, step): stop is still excluded, and counting down requires a negative step.',
        code: `for leap in range(2, 9, 2):\n    print(leap)`,
        outputLabel: 'Output: 2 / 4 / 6 / 8',
        diagramType: 'range-stones',
      },
    ],
    challenges: [
      {
        id: 'f2-c1',
        worldId: 'forest-2',
        kind: 'predict-output',
        kindLabel: 'Predict the Output',
        title: 'Cross the Glowing Stones',
        storyPrompt:
          'How many stones light up, and what numbers print from range(1, 4)?',
        codeSnippet: `for n in range(1, 4):\n    print(n)`,
        options: [
          {
            id: 'b',
            label: '1, 2, 3, 4 (4 iterations)',
            wrongExplanation:
              'Watch the stop rule! Python always stops BEFORE the stop value, so 4 is excluded.',
          },
          { id: 'a', label: '1, 2, 3 (3 iterations)' },
          {
            id: 'c',
            label: '0, 1, 2, 3 (4 iterations)',
            wrongExplanation:
              'Since start = 1 was provided (range(1, 4)), counting begins at 1—not 0.',
          },
          {
            id: 'd',
            label: '1, 4 (2 iterations)',
            wrongExplanation:
              'range(1, 4) counts up by 1 from 1 until just before 4.',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Right! range(1, 4) produces 1, 2, 3—stopping right before 4 for 3 total iterations.',
        conceptHint: 'Start at 1, add 1 each step, and stop before reaching 4.',
        xpReward: 55,
      },
      {
        id: 'f2-c2',
        worldId: 'forest-2',
        kind: 'set-variables',
        kindLabel: 'Tune range() Bounds',
        title: 'Bridge the River in 3 Leaps',
        storyPrompt:
          'Adjust start and stop so range(start, stop, 2) steps onto stones 2, 4, and 6 — and nothing beyond 6!',
        variablePuzzle: {
          codeTemplate: (vars) => [
            `start = ${Number(vars.start)}`,
            `stop = ${Number(vars.stop)}`,
            '',
            'for stone in range(start, stop, 2):',
            '    print(stone)',
          ],
          controls: [
            {
              name: 'start',
              label: 'start',
              type: 'number',
              defaultValue: 0,
              min: 0,
              max: 4,
              step: 1,
            },
            {
              name: 'stop',
              label: 'stop',
              type: 'number',
              defaultValue: 6,
              min: 3,
              max: 10,
              step: 1,
            },
          ],
          targetDescription: 'Target Output: 2, 4, 6',
          evaluate: (vars) => {
            const start = Number(vars.start);
            const stop = Number(vars.stop);
            const seq: number[] = [];
            for (let n = start; n < stop; n += 2) {
              seq.push(n);
            }
            const out = seq.length > 0 ? seq.join(', ') : '(nothing printed)';
            if (seq.length === 3 && seq[0] === 2 && seq[1] === 4 && seq[2] === 6) {
              return {
                passed: true,
                actualOutput: out,
                feedback: `Perfect! range(${start}, ${stop}, 2) produces 2, 4, 6 because stop (${stop}) is strictly greater than 6 and <= 8!`,
              };
            }
            if (seq.includes(6) === false && start === 2 && stop === 6) {
              return {
                passed: false,
                actualOutput: out,
                feedback:
                  'Remember: range() excludes the stop value! With stop = 6, stone 6 is left out. Raise stop to 7 or 8.',
              };
            }
            return {
              passed: false,
              actualOutput: out,
              feedback: `That produced [${out}]. Set start = 2 and stop = 7 or 8 so 2, 4, and 6 are included without reaching 8.`,
            };
          },
        },
        successExplanation:
          'Masterful! You accounted for the excluded stop value so stone 6 was included without jumping to 8.',
        conceptHint: 'To include 6 while stopping before 8, set start = 2 and stop = 7 or 8.',
        xpReward: 65,
      },
      {
        id: 'f2-c3',
        worldId: 'forest-2',
        kind: 'find-bug',
        kindLabel: 'Knowledge Check · Common Mistake',
        title: 'The Empty Waterfall Countdown',
        storyPrompt:
          'Why does this countdown loop print NOTHING at all?',
        codeSnippet: `for count in range(5, 1):\n    print(count)`,
        options: [
          {
            id: 'b',
            label: 'Because 1 is not allowed as a stop number',
            wrongExplanation:
              '1 is completely valid! The problem is the direction Python tries to count.',
          },
          {
            id: 'c',
            label: 'Because range() cannot count down in Python',
            wrongExplanation:
              'range() CAN count down—you just have to pass a negative third argument like -1!',
          },
          {
            id: 'a',
            label: 'Default step is +1, so starting at 5 and moving up never moves toward 1 (needs step -1)',
          },
          {
            id: 'd',
            label: 'print(count) should be print("count")',
            wrongExplanation:
              'print(count) prints numbers cleanly; the loop body never ran once because the range was empty.',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Spot on! Always pass range(5, 1, -1) when counting downward, otherwise the default step of +1 leaves the range empty.',
        conceptHint: 'Think about what step size range(start, stop) uses when no third number is given.',
        xpReward: 60,
      },
    ],
  },

  {
    id: 'forest-3',
    chapterId: 'chapter-2',
    order: 3,
    name: 'The Eternal Cycle',
    topic: 'while Loops & Termination',
    shortTopic: 'while loops',
    storySummary:
      'Deep in a mossy stone ring, magic cycles until a condition turns False. Learn how while loops update variables to terminate safely and avoid infinite traps.',
    mapPos: { x: 54, y: 53 },
    simulatorId: 'loop_while',
    lessons: [
      {
        id: 'f3-l1',
        title: 'Repeating While a Condition Is True',
        storyNote:
          'What if you don’t know in advance how many steps a spell needs, only when to stop?',
        explanation:
          'A while loop checks a condition BEFORE every pass. As long as the condition is True, Python runs the loop body and returns to check again. When False, the loop exits.',
        keyTakeaway:
          'for loops iterate over known items/ranges; while loops keep going as long as a condition stays True.',
        code: `stones = 3\n\nwhile stones > 0:\n    print("Remaining:", stones)\n    stones = stones - 1`,
        outputLabel: 'Output: Remaining: 3 / Remaining: 2 / Remaining: 1',
        diagramType: 'while-cycle',
      },
      {
        id: 'f3-l2',
        title: 'Updating Variables & Avoiding Infinite Loops',
        storyNote:
          'Beware the Eternal Trap: a while loop whose condition NEVER becomes False spins forever!',
        explanation:
          'Every while loop needs a line inside the body that updates the condition variable toward stopping (like charge += 1 or power -= 2). Without an update, it becomes an infinite loop.',
        keyTakeaway:
          'Always ask: "What inside my while loop changes the variable so the condition eventually becomes False?"',
        code: `charge = 1\n\nwhile charge <= 3:\n    print("Rune", charge)\n    charge = charge + 1`,
        outputLabel: 'Output: Rune 1 / Rune 2 / Rune 3',
        diagramType: 'while-cycle',
      },
    ],
    challenges: [
      {
        id: 'f3-c1',
        worldId: 'forest-3',
        kind: 'predict-output',
        kindLabel: 'Predict the Output',
        title: 'Trace the Lantern Countdown',
        storyPrompt:
          'Follow lantern before and inside the while loop. What prints?',
        codeSnippet: `lantern = 3\n\nwhile lantern > 0:\n    print(lantern)\n    lantern = lantern - 1`,
        options: [
          {
            id: 'b',
            label: '3, 2, 1, 0',
            wrongExplanation:
              'Look at the condition: lantern > 0. Once lantern becomes 0, 0 > 0 is False, so the loop stops BEFORE printing 0!',
          },
          { id: 'a', label: '3, 2, 1' },
          {
            id: 'c',
            label: '2, 1, 0',
            wrongExplanation:
              'print(lantern) comes BEFORE lantern = lantern - 1, so the first number printed is 3.',
          },
          {
            id: 'd',
            label: 'Infinite loop (never stops)',
            wrongExplanation:
              'Line 5 decreases lantern by 1 on every turn, so it reaches 0 and stops cleanly after 3 runs.',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Exact! lantern starts at 3, prints 3, 2, 1, and when lantern drops to 0, 0 > 0 is False so the loop ends.',
        conceptHint: 'Check the condition at 0: is 0 > 0 True or False?',
        xpReward: 60,
      },
      {
        id: 'f3-c2',
        worldId: 'forest-3',
        kind: 'find-bug',
        kindLabel: 'Spot the Infinite Trap',
        title: 'Break the Frozen Stone Ring',
        storyPrompt:
          'This spell freezes the adventurer in an infinite loop! What is missing?',
        codeSnippet: `power = 1\n\nwhile power < 4:\n    print("Charging:", power)`,
        options: [
          {
            id: 'b',
            label: 'while needs parentheses around power < 4',
            wrongExplanation:
              'Python does not require parentheses in while conditions. Look at what happens to power on turn 2!',
          },
          {
            id: 'c',
            label: 'power should start at 0 instead of 1',
            wrongExplanation:
              'Even starting at 0, 0 < 4 would still stay True forever unless power changes inside the loop.',
          },
          {
            id: 'a',
            label: 'power is never updated inside the loop, so power < 4 stays True forever',
          },
          {
            id: 'd',
            label: 'while loops cannot use < comparisons',
            wrongExplanation:
              'while loops work with any True/False comparison! The bug is forgetting to increase power (e.g. power = power + 1).',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'You broke the cycle! Adding power = power + 1 inside the loop moves power toward 4 so the loop terminates.',
        conceptHint: 'Look at the value of power on pass 1, pass 2, pass 3... does it ever change?',
        xpReward: 65,
      },
      {
        id: 'f3-c3',
        worldId: 'forest-3',
        kind: 'set-variables',
        kindLabel: 'Knowledge Check · Tune while Loop',
        title: 'Balance the Cycle Crystal',
        storyPrompt:
          'Tune energy and drain so the while loop runs EXACTLY 3 times before stopping safely.',
        variablePuzzle: {
          codeTemplate: (vars) => [
            `energy = ${Number(vars.energy)}`,
            `drain = ${Number(vars.drain)}`,
            'turns = 0',
            '',
            'while energy > 0:',
            '    turns += 1',
            '    energy -= drain',
          ],
          controls: [
            {
              name: 'energy',
              label: 'energy',
              type: 'number',
              defaultValue: 4,
              min: 2,
              max: 8,
              step: 1,
            },
            {
              name: 'drain',
              label: 'drain',
              type: 'number',
              defaultValue: 2,
              min: 1,
              max: 3,
              step: 1,
            },
          ],
          targetDescription: 'Target: turns == 3',
          evaluate: (vars) => {
            let energy = Number(vars.energy);
            const drain = Number(vars.drain);
            let turns = 0;
            while (energy > 0 && turns < 20) {
              turns += 1;
              energy -= drain;
            }
            if (turns === 3) {
              return {
                passed: true,
                actualOutput: `turns = ${turns} (final energy = ${energy})`,
                feedback: `Balanced! Starting at ${Number(vars.energy)} and subtracting ${drain} each turn ran 3 iterations until energy became ${energy} <= 0.`,
              };
            }
            return {
              passed: false,
              actualOutput: `turns = ${turns} (final energy = ${energy})`,
              feedback: `Your loop ran ${turns} time${turns === 1 ? '' : 's'}. Adjust energy and drain so energy drops to 0 or below on the 3rd turn (for example energy = 6, drain = 2 or energy = 3, drain = 1).`,
            };
          },
        },
        successExplanation:
          'Harmonic balance! You controlled the loop variable update so the while cycle ran 3 exact turns and halted.',
        conceptHint: 'Think: energy / drain rounded up equals the number of turns (try 6 and 2, or 3 and 1).',
        xpReward: 70,
      },
    ],
  },

  {
    id: 'forest-4',
    chapterId: 'chapter-2',
    order: 4,
    name: 'The Twin Circles',
    topic: 'Nested Loops & Iteration Order',
    shortTopic: 'Nested loops',
    storySummary:
      'High in the glowing canopy, two fairy circles spin together—an outer circle and an inner circle. Master nested loops, execution order, and total iteration counts.',
    mapPos: { x: 70, y: 27 },
    simulatorId: 'loop_nested',
    lessons: [
      {
        id: 'f4-l1',
        title: 'Inner & Outer Loops',
        storyNote:
          'When a loop lives inside another loop, every single step of the outer loop spins the entire inner loop from start to finish.',
        explanation:
          'The outer loop starts at 0 spaces, and the inner loop sits 4 spaces inside it. On outer turn 1, the inner loop finishes ALL its turns before the outer loop moves to turn 2.',
        keyTakeaway:
          'Total inner executions = (outer iterations) × (inner iterations).',
        code: `for ring in range(1, 3):\n    for rune in range(1, 4):\n        print(ring, rune)`,
        outputLabel: 'Output: 6 pairs (1 1, 1 2, 1 3, 2 1, 2 2, 2 3)',
        diagramType: 'nested-circles',
      },
      {
        id: 'f4-l2',
        title: 'Tracing Execution Order',
        storyNote:
          'Watch carefully: which variable changes fastest—the outer loop variable or the inner one?',
        explanation:
          'The INNER variable changes on every step while the OUTER variable waits! Only after the inner loop ends does the outer loop advance to its next value.',
        keyTakeaway:
          'Inner loop completes a full cycle for EACH single turn of the outer loop.',
        code: `for row in ["A", "B"]:\n    for col in [1, 2]:\n        print(row + str(col))`,
        outputLabel: 'Output: A1 / A2 / B1 / B2',
        diagramType: 'nested-circles',
      },
    ],
    challenges: [
      {
        id: 'f4-c1',
        worldId: 'forest-4',
        kind: 'identify-branch',
        kindLabel: 'Trace Execution Order',
        title: 'Spin the Twin Fairy Rings',
        storyPrompt:
          'In what exact order does Python print the coordinates from these nested loops?',
        codeSnippet: `for r in [1, 2]:\n    for c in ["X", "Y"]:\n        print(r, c)`,
        options: [
          {
            id: 'b',
            label: '(1, X), (2, X), (1, Y), (2, Y)',
            wrongExplanation:
              'Remember: the inner loop (c) finishes ALL its items before the outer loop (r) moves from 1 to 2!',
          },
          {
            id: 'c',
            label: '(1, X), (2, Y)',
            wrongExplanation:
              'Nested loops do not pair items 1-to-1; they test every combination (2 × 2 = 4 pairs).',
          },
          { id: 'a', label: '(1, X), (1, Y), (2, X), (2, Y)' },
          {
            id: 'd',
            label: '(X, 1), (X, 2), (Y, 1), (Y, 2)',
            wrongExplanation:
              'Check print(r, c): r is printed first (1 or 2), and c is printed second ("X" or "Y").',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Spot on! Outer r = 1 stays fixed while inner c runs "X" then "Y"; then r advances to 2 and c runs "X" then "Y" again.',
        conceptHint: 'Hold the outer variable steady at 1 until the inner loop finishes both "X" and "Y".',
        xpReward: 70,
      },
      {
        id: 'f4-c2',
        worldId: 'forest-4',
        kind: 'predict-output',
        kindLabel: 'Count Total Iterations',
        title: 'How Many Fireflies Awaken?',
        storyPrompt:
          'Trace how many times sparks += 1 runs inside these nested range() loops. What does Python print at the end?',
        codeSnippet: `sparks = 0\nfor outer in range(3):\n    for inner in range(4):\n        sparks += 1\nprint(sparks)`,
        options: [
          {
            id: 'b',
            label: '7',
            wrongExplanation:
              'Nested loops MULTIPLY their counts—they don’t add! Each of the 3 outer runs executes the 4 inner steps.',
          },
          { id: 'a', label: '12' },
          {
            id: 'c',
            label: '4',
            wrongExplanation:
              '4 is only the inner count for ONE outer pass. Since outer runs 3 times, multiply 3 × 4!',
          },
          {
            id: 'd',
            label: '6',
            wrongExplanation:
              'range(3) has 3 items (0, 1, 2) and range(4) has 4 items (0, 1, 2, 3): 3 × 4 = 12.',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Yes! 3 outer turns × 4 inner turns = 12 total executions of sparks += 1.',
        conceptHint: 'Multiply outer iterations (3) by inner iterations (4).',
        xpReward: 70,
      },
      {
        id: 'f4-c3',
        worldId: 'forest-4',
        kind: 'set-variables',
        kindLabel: 'Knowledge Check · Tune Twin Circles',
        title: 'Ignite Exactly 6 Canopy Runes',
        storyPrompt:
          'Set outer_rings and inner_runes so the nested loop ignites 6 total runes (with outer_rings >= 2).',
        variablePuzzle: {
          codeTemplate: (vars) => [
            `outer_rings = ${Number(vars.outer_rings)}`,
            `inner_runes = ${Number(vars.inner_runes)}`,
            'lit = 0',
            '',
            'for r in range(outer_rings):',
            '    for s in range(inner_runes):',
            '        lit += 1',
          ],
          controls: [
            {
              name: 'outer_rings',
              label: 'outer_rings',
              type: 'number',
              defaultValue: 2,
              min: 1,
              max: 4,
              step: 1,
            },
            {
              name: 'inner_runes',
              label: 'inner_runes',
              type: 'number',
              defaultValue: 2,
              min: 1,
              max: 5,
              step: 1,
            },
          ],
          targetDescription: 'Target: lit == 6 (outer_rings >= 2)',
          evaluate: (vars) => {
            const outer = Number(vars.outer_rings);
            const inner = Number(vars.inner_runes);
            const lit = outer * inner;
            if (lit === 6 && outer >= 2) {
              return {
                passed: true,
                actualOutput: `lit = ${lit} (${outer} outer × ${inner} inner)`,
                feedback: `Luminous! ${outer} outer rings × ${inner} inner runes = 6 total runes ignited!`,
              };
            }
            if (lit === 6 && outer < 2) {
              return {
                passed: false,
                actualOutput: `lit = ${lit} (${outer} outer × ${inner} inner)`,
                feedback: 'Total is 6, but keep outer_rings at 2 or more so both rings share the work (try 2 × 3 or 3 × 2)!',
              };
            }
            return {
              passed: false,
              actualOutput: `lit = ${lit} (${outer} outer × ${inner} inner)`,
              feedback: `${outer} × ${inner} equals ${lit}. Multiply outer_rings × inner_runes to reach 6 (e.g. 2 × 3 or 3 × 2).`,
            };
          },
        },
        successExplanation:
          'Twin circles aligned! You mastered multiplying outer and inner counts in nested loops.',
        conceptHint: 'Pick two numbers (outer_rings >= 2) whose product is 6.',
        xpReward: 75,
      },
    ],
  },

  {
    id: 'forest-5',
    chapterId: 'chapter-2',
    order: 5,
    name: 'The Forest Guardian',
    topic: 'Boss Mastery: All Loop Spells',
    shortTopic: 'Forest Boss',
    storySummary:
      'Before the luminous Spirit Tree stands The Forest Guardian. Combine for loops, range(), while cycles, and nested loops to restore harmony to The Endless Forest!',
    mapPos: { x: 86, y: 52 },
    simulatorId: 'loop_guardian',
    isBossWorld: true,
    lessons: [
      {
        id: 'f5-l1',
        title: 'Preparing for The Forest Guardian',
        storyNote:
          'Review every loop spell before facing the ancient stag guardian of the Spirit Tree.',
        explanation:
          'Use for item in seq when iterating over lists or strings, range(start, stop, step) for numeric sequences (stop excluded!), while for condition-driven cycles with an updated variable, and nested loops for grid/pair combinations.',
        keyTakeaway:
          'Trace loop variables step by step: watch when a loop starts, how variables change, and exactly when it stops.',
        code: `total = 0\nfor wave in range(1, 4):\n    total += wave\nprint("Shield Power:", total)`,
        outputLabel: 'Output: Shield Power: 6',
        diagramType: 'forest-boss-review',
      },
    ],
    challenges: [
      {
        id: 'f5-c1',
        worldId: 'forest-5',
        kind: 'predict-output',
        kindLabel: 'Sanctuary Warm-Up · Loop Mix',
        title: 'Count the Spirit Tree Leaves',
        storyPrompt:
          'Before challenging the Guardian, trace this combined loop + conditional spell. What prints?',
        codeSnippet: `count = 0\nfor n in range(1, 6):\n    if n % 2 == 0:\n        count += 1\nprint(count)`,
        options: [
          {
            id: 'b',
            label: '3',
            wrongExplanation:
              'Remember range(1, 6) produces 1, 2, 3, 4, 5 (6 is excluded). Only 2 and 4 are even!',
          },
          { id: 'a', label: '2' },
          {
            id: 'c',
            label: '5',
            wrongExplanation:
              'The if n % 2 == 0 check only increments count for even numbers (2 and 4).',
          },
          {
            id: 'd',
            label: '6',
            wrongExplanation:
              'count counts how many even numbers are in [1, 2, 3, 4, 5], which is 2.',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Sharp tracing! In range(1, 6) = [1, 2, 3, 4, 5], only 2 and 4 are even, so count becomes 2.',
        conceptHint: 'List every number in range(1, 6), then count which ones are divisible by 2.',
        xpReward: 75,
      },
      {
        id: 'f5-c2',
        worldId: 'forest-5',
        kind: 'choose-code',
        kindLabel: 'Knowledge Check · Choosing the Right Loop',
        title: 'Pick the Safe Countdown Spell',
        storyPrompt:
          'Which loop safely counts 3, 2, 1 without causing an infinite loop or missing 1?',
        options: [
          {
            id: 'b',
            label: 'for n in range(3, 1):\n    print(n)',
            isCode: true,
            wrongExplanation:
              'range(3, 1) has default step +1, so it stops immediately and prints nothing!',
          },
          {
            id: 'c',
            label: 'n = 3\nwhile n > 0:\n    print(n)',
            isCode: true,
            wrongExplanation:
              'Watch out! n is never decreased inside the while loop, causing an infinite loop!',
          },
          {
            id: 'a',
            label: 'for n in range(3, 0, -1):\n    print(n)',
            isCode: true,
          },
          {
            id: 'd',
            label: 'n = 3\nwhile n < 0:\n    print(n)\n    n -= 1',
            isCode: true,
            wrongExplanation:
              'At the start, n is 3, and 3 < 0 is False—so this while loop never runs even once!',
          },
        ],
        correctOptionId: 'a',
        successExplanation:
          'Clean mastery! range(3, 0, -1) starts at 3, steps by -1, and stops right before 0 — printing 3, 2, 1!',
        conceptHint: 'To include 1 while counting down from 3, stop must be 0 with step -1.',
        xpReward: 75,
      },
    ],
  },
];

export const BOSS_ENCOUNTER: BossQuestion[] = [
  {
    id: 'boss-1',
    phaseTitle: 'Phase 1 · Shattering the Gate Ward',
    bossTaunt:
      '“Foolish traveler! Your simple if-spells cannot even read a boundary check!”',
    prompt: 'What does this spell print when power = 50?',
    codeSnippet: `power = 50\n\nif power > 50:\n    print("Overload")\nelif power == 50:\n    print("Direct Hit!")\nelse:\n    print("Weak Spark")`,
    options: [
      {
        id: 'b',
        label: 'Overload',
        wrongExplanation:
          'Careful! 50 > 50 is False because > means strictly greater than (not equal). Python moves to elif power == 50, which is True!',
      },
      { id: 'a', label: 'Direct Hit!' },
      {
        id: 'c',
        label: 'Weak Spark',
        wrongExplanation:
          'Check the elif line: 50 == 50 is True, so Python prints "Direct Hit!" and never reaches else.',
      },
    ],
    correctOptionId: 'a',
    successExplanation:
      'A direct hit! 50 > 50 is False, so Python evaluated elif power == 50 (True) and struck the Guardian’s outer ward!',
    damage: 20,
  },
  {
    id: 'boss-2',
    phaseTitle: 'Phase 2 · Breaking the Twin-Rune Shield',
    bossTaunt:
      '“My barrier feeds on confusion between AND and OR. Try breaking through!”',
    prompt: 'Which output does Python produce?',
    codeSnippet: `has_blade = True\nhas_focus = False\ncursed = False\n\nif has_blade and (has_focus or not cursed):\n    print("Barrier Shattered!")\nelse:\n    print("Attack Deflected")`,
    options: [
      { id: 'a', label: 'Barrier Shattered!' },
      {
        id: 'b',
        label: 'Attack Deflected',
        wrongExplanation:
          'Step inside the parentheses first: cursed is False, so not cursed is True! Then (False or True) is True. Finally, True and True is True!',
      },
      {
        id: 'c',
        label: 'SyntaxError',
        wrongExplanation:
          'Parentheses in Python conditions are completely valid and help group Boolean logic clearly.',
      },
    ],
    correctOptionId: 'a',
    successExplanation:
      'Boom! not False → True, (False or True) → True, and True and True → True! The Twin-Rune Shield cracks!',
    damage: 20,
  },
  {
    id: 'boss-3',
    phaseTitle: 'Phase 3 · Navigating the Chaos Labyrinth',
    bossTaunt:
      '“Two conditions look true at once! Which path will your precious Python take?”',
    prompt: 'What does Python print when chaos = 15?',
    codeSnippet: `chaos = 15\n\nif chaos < 20:\n    print("Counterspell Alpha")\nelif chaos < 30:\n    print("Counterspell Beta")\nelse:\n    print("Counterspell Omega")`,
    options: [
      {
        id: 'b',
        label: 'Counterspell Alpha and Counterspell Beta',
        wrongExplanation:
          'Never both! In an if/elif/else chain, Python executes ONLY the first matching branch (chaos < 20) and skips all remaining elif/else lines.',
      },
      {
        id: 'c',
        label: 'Counterspell Beta',
        wrongExplanation:
          'Python always tests from top to bottom. Since 15 < 20 is already True, it stops at Counterspell Alpha.',
      },
      { id: 'a', label: 'Counterspell Alpha' },
    ],
    correctOptionId: 'a',
    successExplanation:
      'Counterspell Alpha lands! Python’s first-match rule cuts right through the Chaos Labyrinth.',
    damage: 20,
  },
  {
    id: 'boss-4',
    phaseTitle: 'Phase 4 · Piercing the Nested Core',
    bossTaunt:
      '“Layers inside layers! Lose track of indentation and your spell fails!”',
    prompt: 'Trace both indentation levels carefully. What prints?',
    codeSnippet: `shield_intact = True\nenergy = 30\n\nif shield_intact:\n    if energy >= 40:\n        print("Full Beam")\n    else:\n        print("Precision Strike")\nelse:\n    print("Retreat")`,
    options: [
      { id: 'a', label: 'Precision Strike' },
      {
        id: 'b',
        label: 'Retreat',
        wrongExplanation:
          'shield_intact is True, so Python enters the outer if and skips the outer else ("Retreat"). Inside, 30 >= 40 is False, triggering the inner else!',
      },
      {
        id: 'c',
        label: 'Full Beam',
        wrongExplanation:
          'energy is 30, and 30 >= 40 is False—so Python takes the inner else branch ("Precision Strike").',
      },
    ],
    correctOptionId: 'a',
    successExplanation:
      'Precision Strike hits the Guardian’s core! You traced the outer if and inner else without flinching.',
    damage: 20,
  },
  {
    id: 'boss-5',
    phaseTitle: 'Final Strike · Restore the Crystal of Decisions',
    bossTaunt:
      '“One last riddle! Choose the exact condition that restores the Crystal ONLY when shards == 5 and chaos_active is False!”',
    prompt: 'Select the winning Python condition for the final strike:',
    codeSnippet: `shards = 5\nchaos_active = False\n\n# Which line restores the Crystal safely?\n_______________________________\n    print("CRYSTAL RESTORED!")`,
    options: [
      {
        id: 'b',
        label: 'if shards = 5 and not chaos_active:',
        isCode: true,
        wrongExplanation:
          'Watch that = sign! A single = assigns a value instead of comparing. Use == to check if shards equals 5.',
      },
      {
        id: 'c',
        label: 'if shards == 5 or not chaos_active:',
        isCode: true,
        wrongExplanation:
          'Using "or" would let the spell fire even with fewer than 5 shards! Use "and" so BOTH safety checks must be True.',
      },
      { id: 'a', label: 'if shards == 5 and not chaos_active:', isCode: true },
      {
        id: 'd',
        label: 'if shards == 5 and chaos_active:',
        isCode: true,
        wrongExplanation:
          'Because chaos_active is False, checking "and chaos_active" evaluates to False! Use "not chaos_active" to check that chaos is gone.',
      },
    ],
    correctOptionId: 'a',
    successExplanation:
      'THE FINAL SPELL LANDS! Using ==, and, not, and a colon (:) shatters the Guardian of Chaos and restores the Crystal of Decisions!',
    damage: 20,
  },
];

export const FOREST_BOSS_ENCOUNTER: BossQuestion[] = [
  {
    id: 'forest-boss-1',
    phaseTitle: 'Phase 1 · Awakening the Leaf Runes',
    bossTaunt:
      '“Traveler, my antlers hold words of ancient bark. Show me you know how for-loops read every letter!”',
    prompt: 'What does Python print when running this spell?',
    codeSnippet: `count = 0\nfor ch in "OAK":\n    count += 1\nprint(count)`,
    options: [
      {
        id: 'b',
        label: 'OAK',
        wrongExplanation:
          'Notice print(count) prints the number count, not the letters themselves!',
      },
      { id: 'a', label: '3' },
      {
        id: 'c',
        label: '1',
        wrongExplanation:
          'The loop runs once per character in "OAK" ("O", "A", "K"), adding 1 each time for a total of 3.',
      },
    ],
    correctOptionId: 'a',
    successExplanation:
      'Direct hit! Looping over "OAK" executes count += 1 three times, printing 3.',
    damage: 20,
  },
  {
    id: 'forest-boss-2',
    phaseTitle: 'Phase 2 · Crossing the Rapid Stepping Stones',
    bossTaunt:
      '“Stepping stones skip across the current! Misjudge stop or step, and the river sweeps your spell away!”',
    prompt: 'What is the final sum printed by this range() spell?',
    codeSnippet: `total = 0\nfor x in range(2, 7, 2):\n    total += x\nprint(total)`,
    options: [
      {
        id: 'b',
        label: '18',
        wrongExplanation:
          'Remember: range(2, 7, 2) stops BEFORE 7! The numbers are 2, 4, and 6—not 8.',
      },
      {
        id: 'c',
        label: '6',
        wrongExplanation:
          '6 is only the last number in the range; total adds them together: 2 + 4 + 6.',
      },
      { id: 'a', label: '12' },
    ],
    correctOptionId: 'a',
    successExplanation:
      'Splash! range(2, 7, 2) produces 2, 4, 6, and 2 + 4 + 6 = 12 cracks the Guardian’s river ward!',
    damage: 20,
  },
  {
    id: 'forest-boss-3',
    phaseTitle: 'Phase 3 · Breaking the Eternal Root Loop',
    bossTaunt:
      '“My roots grow faster than you think! Trace this while cycle before it traps you!”',
    prompt: 'What does Python print when the while loop finishes?',
    codeSnippet: `power = 1\nwhile power < 8:\n    power = power * 2\nprint(power)`,
    options: [
      {
        id: 'b',
        label: '4',
        wrongExplanation:
          'When power is 4, 4 < 8 is still True! So Python runs one more pass: 4 * 2 = 8.',
      },
      { id: 'a', label: '8' },
      {
        id: 'c',
        label: '16',
        wrongExplanation:
          'Once power reaches 8, Python checks 8 < 8, which is False, so it exits immediately before doubling again.',
      },
    ],
    correctOptionId: 'a',
    successExplanation:
      'Root shattered! power doubles 1 → 2 → 4 → 8, then 8 < 8 is False, printing 8!',
    damage: 20,
  },
  {
    id: 'forest-boss-4',
    phaseTitle: 'Phase 4 · Untangling the Canopy Circles',
    bossTaunt:
      '“Nested circles weave combinations inside combinations! Trace every turn without losing count!”',
    prompt: 'What is printed on the LAST line of output?',
    codeSnippet: `for ring in range(1, 3):\n    for leaf in range(1, 4):\n        last_pair = str(ring) + "-" + str(leaf)\nprint(last_pair)`,
    options: [
      {
        id: 'b',
        label: '3-4',
        wrongExplanation:
          'Remember range() excludes stop! range(1, 3) stops at 2, and range(1, 4) stops at 3.',
      },
      {
        id: 'c',
        label: '2-4',
        wrongExplanation:
          'range(1, 4) produces 1, 2, 3 — so 4 is never reached.',
      },
      { id: 'a', label: '2-3' },
    ],
    correctOptionId: 'a',
    successExplanation:
      'Precision hit! The final outer value is 2 and the final inner value is 3, leaving last_pair as "2-3".',
    damage: 20,
  },
  {
    id: 'forest-boss-5',
    phaseTitle: 'Final Strike · Harmonize the Spirit Tree',
    bossTaunt:
      '“One last combined spell! Nested loops AND a condition — choose the exact code that prints 6!”',
    prompt: 'Which nested loop spell prints 6 to awaken the Spirit Tree?',
    codeSnippet: `# Goal: add 1 to score ONLY when i != j\nscore = 0\n_______________________________\nprint(score)`,
    options: [
      {
        id: 'b',
        label: 'for i in range(2):\n    for j in range(3):\n        if i == j:\n            score += 1',
        isCode: true,
        wrongExplanation:
          'When i == j for range(2) and range(3), only (0,0) and (1,1) match—giving 2, not 6!',
      },
      {
        id: 'a',
        label: 'for i in range(3):\n    for j in range(3):\n        if i != j:\n            score += 1',
        isCode: true,
      },
      {
        id: 'c',
        label: 'for i in range(3):\n    for j in range(2):\n        score += 1',
        isCode: true,
        wrongExplanation:
          'Wait—while 3 × 2 is 6, that ignores the rule "ONLY when i != j"! With i != j on 3×3, the 9 pairs minus 3 diagonal pairs (0==0, 1==1, 2==2) also equal 6 and follow the rule!',
      },
    ],
    correctOptionId: 'a',
    successExplanation:
      'THE SPIRIT TREE BLOOMS! A 3×3 nested loop gives 9 pairs, and skipping i == j (3 pairs) yields 6 exact points of forest harmony!',
    damage: 20,
  },
];

export function getWorldById(id: string): WorldRegion {
  return WORLD_REGIONS.find((w) => w.id === id) ?? WORLD_REGIONS[0];
}

export function getRegionsByChapter(chapterId: ChapterId): WorldRegion[] {
  return WORLD_REGIONS.filter((w) => w.chapterId === chapterId);
}
