export interface GameGuide {
  name: string;
  about: string;
  objective: string;
  howToStart: string[];
  rules: string[];
  buttons: { name: string; action: string }[];
  turns: string;
  scoring: string;
  resultCalculation: string;
  commonMistakes: string[];
  exampleRound: string;
}

export const gameGuides: Record<string, GameGuide> = {
  'casino-roulette': {
    name: 'Ocean Roulette',
    about: 'A classic roulette wheel with 37 numbers (0-36). You bet on where the ball will land.',
    objective: 'Predict where the ball will land on the spinning wheel.',
    howToStart: [
      'Choose a bet type: Red, Black, Even, Odd, Low (1-18), or High (19-36).',
      'Tap a bet button to select it.',
      'Press SPIN to start the wheel.',
      'Wait for the wheel to stop.',
      'The result number and color are displayed.',
    ],
    rules: [
      'You must select a bet type before spinning.',
      'You need enough Ocean Coins to cover the bet.',
      'Red and Black pay 2x your bet.',
      'Even, Odd, Low, and High also pay 2x.',
      'If the ball lands on 0 (green), all Red/Black/Even/Odd/Low/High bets lose.',
    ],
    buttons: [
      { name: 'RED', action: 'Bet that the result is a red number' },
      { name: 'BLACK', action: 'Bet that the result is a black number' },
      { name: 'EVEN', action: 'Bet that the result is an even number (not 0)' },
      { name: 'ODD', action: 'Bet that the result is an odd number' },
      { name: '1-18', action: 'Bet that the result is between 1 and 18' },
      { name: '19-36', action: 'Bet that the result is between 19 and 36' },
      { name: 'SPIN', action: 'Spin the roulette wheel' },
    ],
    turns: 'Each spin is one turn. You place a bet, spin, and see the result.',
    scoring: 'Winning bets pay 2x your bet amount. Your bet is deducted first, then doubled if you win.',
    resultCalculation: 'The wheel generates a random number 0-36. Your bet type is checked against the result. If it matches, you win 2x.',
    commonMistakes: [
      'Forgetting that 0 is green and loses all Red/Black/Even/Odd bets.',
      'Spinning without selecting a bet type first.',
      'Not checking if you have enough coins to bet.',
    ],
    exampleRound: 'You select RED and press SPIN. The wheel lands on 14 (red). You win 2x your bet. If it landed on 0 or any black number, you would lose your bet.',
  },
  'casino-blackjack': {
    name: 'Heaven Blackjack',
    about: 'A card game where you try to beat the dealer by getting closer to 21 without going over.',
    objective: 'Get a hand value closer to 21 than the dealer without exceeding 21.',
    howToStart: [
      'Press DEAL to receive two cards.',
      'Check your hand value shown below your cards.',
      'Choose to HIT (take another card) or STAND (keep your hand).',
      'If you HIT and go over 21, you bust and lose.',
      'If you STAND, the dealer reveals their cards and draws until 17+.',
      'The higher hand under 21 wins.',
    ],
    rules: [
      'Number cards are worth their face value.',
      'Face cards (J, Q, K) are worth 10.',
      'Aces are worth 11 or 1 (auto-adjusted to avoid busting).',
      'Dealer must hit until their hand is 17 or higher.',
      'Blackjack (21 on first two cards) pays 2.5x.',
      'Normal win pays 2x. Tie (push) returns your bet.',
    ],
    buttons: [
      { name: 'DEAL', action: 'Start a new round with two cards each' },
      { name: 'HIT', action: 'Take one more card from the deck' },
      { name: 'STAND', action: 'Keep your current hand and end your turn' },
      { name: 'NEW ROUND', action: 'Clear the table and start fresh' },
    ],
    turns: 'You go first. You can HIT as many times as you want until you STAND or BUST. Then the dealer plays automatically.',
    scoring: 'Win: 2x your bet. Blackjack: 2.5x your bet. Push (tie): 1x (bet returned). Loss: bet forfeited.',
    resultCalculation: 'Compare your hand value to the dealer. If you bust (over 21), you lose immediately. If the dealer busts, you win. Otherwise, the higher hand wins.',
    commonMistakes: [
      'Hitting when you already have 17+ (high risk of busting).',
      'Not realizing the dealer must hit below 17 (you might win by standing).',
      'Forgetting that Aces auto-adjust between 1 and 11.',
    ],
    exampleRound: 'You are dealt a 10 and a 6 (total 16). You HIT and get a 5 (total 21). You STAND. The dealer has 10 and 7 (total 17) and must stand. You win with 21 vs 17.',
  },
  'casino-slots': {
    name: 'Ocean Slots',
    about: 'A slot machine with 3 reels and 6 symbols. Match symbols to win.',
    objective: 'Get matching symbols across the reels for payouts.',
    howToStart: [
      'Press SPIN to start the reels.',
      'Watch the reels spin and stop.',
      'Check if any symbols match.',
      'Three matching symbols = jackpot (10x).',
      'Two matching symbols = 2x payout.',
      'No match = lose your bet.',
    ],
    rules: [
      'Three of the same symbol pays 10x your bet.',
      'Any two matching symbols pay 2x your bet.',
      'No matching symbols means you lose your bet.',
      'You need enough coins to cover the bet.',
    ],
    buttons: [
      { name: 'SPIN', action: 'Spin all three reels at once' },
    ],
    turns: 'Each SPIN is one turn. Spin, see the result, repeat.',
    scoring: 'Triple match: 10x. Pair match: 2x. No match: lose bet.',
    resultCalculation: 'Three random symbols are generated. If all three match, jackpot. If any two match, pair win. Otherwise, loss.',
    commonMistakes: [
      'Spinning too fast without checking results.',
      'Not managing coins — each spin costs your bet amount.',
    ],
    exampleRound: 'You press SPIN. Reels show: star, star, diamond. Two stars match — you win 2x your bet. If all three were stars, you would win 10x.',
  },
  'casino-dice': {
    name: 'Ocean Craps',
    about: 'A dice game where you bet on the total of two dice.',
    objective: 'Predict the range or exact total of two dice.',
    howToStart: [
      'Choose a bet: LOW (2-6), SEVEN (exactly 7), or HIGH (8-12).',
      'Press ROLL to throw the dice.',
      'Watch the dice settle and check the total.',
      'If your bet matches, you win the multiplier.',
    ],
    rules: [
      'LOW bet wins if total is 2-6 (pays 2x).',
      'HIGH bet wins if total is 8-12 (pays 2x).',
      'SEVEN bet wins if total is exactly 7 (pays 5x).',
      'Any other result for your bet type means you lose.',
      'You need enough coins to cover the bet.',
    ],
    buttons: [
      { name: '2-6 (LOW)', action: 'Bet the dice total will be between 2 and 6' },
      { name: 'SEVEN (5x)', action: 'Bet the dice total will be exactly 7 (high risk, high reward)' },
      { name: '8-12 (HIGH)', action: 'Bet the dice total will be between 8 and 12' },
      { name: 'ROLL', action: 'Roll the two dice' },
    ],
    turns: 'Each ROLL is one turn. Place your bet, roll, and see the result.',
    scoring: 'LOW and HIGH pay 2x. SEVEN pays 5x. Wrong prediction loses your bet.',
    resultCalculation: 'Two dice are rolled (1-6 each). Their sum is calculated. Your bet type is checked against the total.',
    commonMistakes: [
      'Not understanding that 7 is excluded from LOW and HIGH bets.',
      'Choosing SEVEN too often — it only has a 1-in-6 chance.',
      'Forgetting to select a bet type before rolling.',
    ],
    exampleRound: 'You select HIGH and press ROLL. Dice show 5 and 4 (total 9). Since 9 is between 8-12, you win 2x your bet.',
  },
  'reflex-grid': {
    name: 'Reflex Grid',
    about: 'A 4x4 grid where one tile glows at a time. Tap it before it moves.',
    objective: 'Tap as many glowing tiles as possible before time runs out.',
    howToStart: [
      'Press START GAME.',
      'Watch the 4x4 grid for a glowing tile.',
      'Tap the glowing tile as fast as you can.',
      'A new tile glows after each tap.',
      'Keep going until the timer hits zero.',
    ],
    rules: [
      'Only tap the glowing tile.',
      'Tapping the wrong tile resets your combo.',
      'Each correct tap gives points (more at higher difficulty).',
      'The game lasts 30 seconds.',
      'Tiles appear faster as difficulty increases.',
    ],
    buttons: [
      { name: 'START GAME', action: 'Begin the 30-second round' },
      { name: 'Grid tiles', action: 'Tap the glowing one to score' },
    ],
    turns: 'Continuous. One tile glows at a time. Tap it, the next appears.',
    scoring: 'Each correct tap: 10 + difficulty x 2 points. Combo multiplier increases with consecutive correct taps.',
    resultCalculation: 'Final score = total points from all correct taps. Higher combos give higher scores.',
    commonMistakes: [
      'Tapping too fast and hitting the wrong tile.',
      'Not building combos — each wrong tap resets your combo to 0.',
      'Waiting too long — the tile moves on its own.',
    ],
    exampleRound: 'A tile at position 3 glows. You tap it and get 12 points. The next tile at position 9 glows. You tap it for 12 more points and a 2x combo.',
  },
  'memory-flip': {
    name: 'Memory Flip',
    about: 'A card matching game. Flip cards to find matching pairs.',
    objective: 'Match all pairs of cards from memory before time runs out.',
    howToStart: [
      'Press START GAME.',
      'Tap a card to reveal its symbol.',
      'Tap a second card to try to find its match.',
      'If they match, they stay revealed.',
      'If not, they flip back. Remember the symbols!',
      'Match all pairs before time runs out.',
    ],
    rules: [
      'You can only flip two cards at a time.',
      'Matching pairs stay face-up permanently.',
      'Wrong matches flip back after a moment.',
      'Each match gives 20 points.',
      'Wrong guesses reset your combo.',
    ],
    buttons: [
      { name: 'START GAME', action: 'Begin the memory challenge' },
      { name: 'Cards', action: 'Tap to flip and reveal the symbol' },
    ],
    turns: 'Flip two cards per turn. If they match, they stay. If not, they flip back.',
    scoring: 'Each matched pair: 20 points. Combos build with consecutive matches.',
    resultCalculation: 'Final score = total points from all matched pairs within the time limit.',
    commonMistakes: [
      'Flipping random cards without remembering positions.',
      'Not building combos by matching pairs in sequence.',
      'Flipping too fast and forgetting previous reveals.',
    ],
    exampleRound: 'You flip a card and see a star. You flip another and see a diamond. They do not match. You flip a third card — another star. Now you know where the star pair is.',
  },
  'reaction-rush': {
    name: 'Reaction Rush',
    about: 'Test your reaction speed. Wait for the screen to turn green, then tap instantly.',
    objective: 'Tap as fast as possible when the screen turns green.',
    howToStart: [
      'Press START GAME.',
      'The screen shows "Wait for green..."',
      'After a random delay, the screen turns green and says "TAP NOW!"',
      'Tap immediately to score.',
      'Tapping too early (before green) is a penalty.',
    ],
    rules: [
      'Wait for the green screen before tapping.',
      'Tapping during the waiting phase = "Too soon!" penalty.',
      'Faster reactions score more points.',
      'Each round generates a new random delay.',
    ],
    buttons: [
      { name: 'START GAME', action: 'Begin the reaction test' },
      { name: 'Tap area', action: 'Tap anywhere on the colored area' },
    ],
    turns: 'Each round: wait, then react. The game continues for 30 seconds.',
    scoring: 'Points = max(5, 50 - reaction_time_in_tenths). Faster = more points.',
    resultCalculation: 'Your reaction time in milliseconds is measured. Faster reactions yield higher scores.',
    commonMistakes: [
      'Tapping before the screen turns green (too soon penalty).',
      'Not paying attention during the waiting phase.',
      'Hesitating instead of tapping instantly.',
    ],
    exampleRound: 'The screen says "Wait for green..." After 1.5 seconds it turns green. You tap in 280ms. You score 22 points. Your last reaction time is displayed.',
  },
  'target-lock': {
    name: 'Target Lock',
    about: 'Click moving targets on a board. Hit them before they teleport.',
    objective: 'Hit as many targets as possible before time runs out.',
    howToStart: [
      'Press START GAME.',
      'A pink target appears on the board.',
      'Click the target to score.',
      'A new target appears at a random position.',
      'Keep hitting targets until time runs out.',
    ],
    rules: [
      'Click the target to score points.',
      'Missing (clicking empty space) resets your combo.',
      'Targets move to new positions automatically.',
      'Higher difficulty = targets move faster.',
      'Game lasts 30 seconds.',
    ],
    buttons: [
      { name: 'START GAME', action: 'Begin the target practice' },
      { name: 'Target', action: 'Click the pink circle to score' },
    ],
    turns: 'Continuous. Hit a target, a new one appears. Keep going until time runs out.',
    scoring: 'Each hit: 15 + difficulty x 3 points. Combos increase with consecutive hits.',
    resultCalculation: 'Final score = total points from all successful hits within the time limit.',
    commonMistakes: [
      'Clicking empty space instead of the target.',
      'Not reacting fast enough before the target moves.',
      'Breaking combos by missing.',
    ],
    exampleRound: 'A target appears at 30%, 50%. You click it for 18 points. A new target appears at 70%, 20%. You hit it for 18 more points and a 2x combo.',
  },
  'path-finder': {
    name: 'Path Finder',
    about: 'Trace a glowing path on a 4x4 grid in the correct order.',
    objective: 'Follow the highlighted path step by step without errors.',
    howToStart: [
      'Press START GAME.',
      'A path of glowing tiles appears on the grid.',
      'Tap the tiles in the correct order (follow the glow).',
      'The current tile to tap is highlighted brightly.',
      'Complete the path to get a new, longer one.',
    ],
    rules: [
      'Tap tiles in the exact order of the path.',
      'The current target tile is brightly highlighted.',
      'Already-completed tiles stay dimly lit.',
      'Tapping the wrong tile resets your combo.',
      'Completing a path gives bonus points.',
    ],
    buttons: [
      { name: 'START GAME', action: 'Begin the path tracing challenge' },
      { name: 'Grid tiles', action: 'Tap in the correct path order' },
    ],
    turns: 'Each path is one sequence. Complete it to get a new, longer path.',
    scoring: 'Each correct tile: small points. Completing a full path: 30 + difficulty x 5 bonus points.',
    resultCalculation: 'Final score = total points from completed paths and correct tiles.',
    commonMistakes: [
      'Tapping tiles out of order.',
      'Not following the brightness — the brightest tile is next.',
      'Rushing and hitting the wrong tile.',
    ],
    exampleRound: 'A path of 5 tiles glows. The first tile is brightest. You tap it, then the next brightens. You follow the path to the end and earn 35 bonus points.',
  },
  'number-blast': {
    name: 'Number Blast',
    about: 'Tap numbered buttons in order from 1 to the highest number.',
    objective: 'Tap all numbers in ascending sequence as fast as possible.',
    howToStart: [
      'Press START GAME.',
      'Numbered circles appear on the board.',
      'Tap the number 1 first.',
      'Then tap 2, then 3, and so on.',
      'When all numbers are tapped, a new set appears.',
    ],
    rules: [
      'Tap numbers in order: 1, 2, 3, 4, etc.',
      'Tapping the wrong number resets your combo.',
      'The "Next" indicator shows which number to tap.',
      'Each correct tap gives 10 points.',
      'Complete a full set to get a new one.',
    ],
    buttons: [
      { name: 'START GAME', action: 'Begin the number sequence challenge' },
      { name: 'Numbers', action: 'Tap in order from 1 upward' },
    ],
    turns: 'Tap numbers one at a time. Complete a set to get a new set.',
    scoring: 'Each correct number: 10 points. Combos build with consecutive correct taps.',
    resultCalculation: 'Final score = total points from all correctly tapped numbers within the time limit.',
    commonMistakes: [
      'Tapping numbers out of order.',
      'Not checking the "Next" indicator.',
      'Losing track of which number comes next.',
    ],
    exampleRound: 'Numbers 1-5 appear scattered. You tap 1, then 2, then 3, then 4, then 5. You earn 50 points. A new set of 6 numbers appears.',
  },
  'perfect-timing': {
    name: 'Perfect Timing',
    about: 'Stop a moving marker exactly on the target line.',
    objective: 'Press STOP when the marker aligns with the target zone.',
    howToStart: [
      'Press START GAME.',
      'A marker bounces left and right on a bar.',
      'A thin target line shows where to stop it.',
      'Press STOP when the marker is on the target.',
      'Closer stops score more points.',
    ],
    rules: [
      'The marker moves automatically.',
      'Press STOP to halt the marker.',
      'Within 5 units of target: 50 points (perfect).',
      'Within 15 units: 20 points (good).',
      'Further than 15 units: combo resets.',
    ],
    buttons: [
      { name: 'START GAME', action: 'Begin the timing challenge' },
      { name: 'STOP', action: 'Halt the moving marker' },
    ],
    turns: 'Each STOP is one turn. After stopping, a new round begins after a brief pause.',
    scoring: 'Perfect (within 5): 50 points. Good (within 15): 20 points. Miss: combo resets.',
    resultCalculation: 'Distance between marker and target is measured. Smaller distance = higher score.',
    commonMistakes: [
      'Stopping too early or too late.',
      'Not watching the target line position.',
      'Rushing the stop instead of timing it carefully.',
    ],
    exampleRound: 'The marker bounces. The target is at 45%. You press STOP when the marker is at 43%. Distance is 2 units — perfect! You score 50 points.',
  },
  'light-sequence': {
    name: 'Light Sequence',
    about: 'Watch a pattern of glowing buttons, then repeat it from memory.',
    objective: 'Repeat the growing light pattern without mistakes.',
    howToStart: [
      'Press START GAME.',
      'Watch the buttons light up in sequence.',
      'After the pattern finishes, tap the buttons in the same order.',
      'Each round adds one more step to the pattern.',
      'One mistake resets the sequence.',
    ],
    rules: [
      'Watch the pattern carefully.',
      'Repeat it by tapping the buttons in order.',
      'Each round adds one step to the sequence.',
      'One wrong tap resets the entire sequence.',
      'Longer sequences = more points.',
    ],
    buttons: [
      { name: 'START GAME', action: 'Begin the pattern memory game' },
      { name: 'Colored buttons', action: 'Tap to repeat the shown pattern' },
    ],
    turns: 'Watch the pattern, then repeat. Each round gets longer by one step.',
    scoring: 'Each correct round: 10 x sequence_length points. Longer sequences = exponentially more points.',
    resultCalculation: 'Final score = total points from all correctly repeated sequences.',
    commonMistakes: [
      'Not watching the full pattern before starting to tap.',
      'Forgetting the order as sequences get longer.',
      'Tapping during the "watch" phase (inputs are ignored).',
    ],
    exampleRound: 'The game shows: blue, green. You tap blue, then green. Correct! Next round shows: blue, green, red. You repeat all three. You earn 10 + 30 = 40 points.',
  },
};

export interface ChatbotResponse {
  text: string;
  isGameGuide?: boolean;
}

export function getChatbotResponse(message: string, currentGameId?: string | null): ChatbotResponse {
  const msg = message.toLowerCase().trim();

  // Game help detection
  if (msg.includes('how') && (msg.includes('play') || msg.includes('game')) || msg.includes("don't know") || msg.includes('dont know') || msg.includes('explain') || msg.includes('help me with')) {
    const gameId = currentGameId || detectGameFromMessage(msg);
    if (gameId && gameGuides[gameId]) {
      const guide = gameGuides[gameId];
      return {
        text: formatGameGuide(guide),
        isGameGuide: true,
      };
    }
    if (!currentGameId) {
      return {
        text: "I'd love to help! Which game are you asking about? You can open any game from the Casino & Games section and I'll automatically know which one you're viewing. You can also ask about: Ocean Roulette, Heaven Blackjack, Ocean Slots, Ocean Craps, Reflex Grid, Memory Flip, Reaction Rush, Target Lock, Path Finder, Number Blast, Perfect Timing, or Light Sequence.",
      };
    }
  }

  // Rules
  if (msg.includes('rule')) {
    const gameId = currentGameId || detectGameFromMessage(msg);
    if (gameId && gameGuides[gameId]) {
      return { text: `**${gameGuides[gameId].name} - RULES**\n\n${gameGuides[gameId].rules.map((r, i) => `${i + 1}. ${r}`).join('\n')}`, isGameGuide: true };
    }
  }

  // Scoring
  if (msg.includes('scor') || msg.includes('point')) {
    const gameId = currentGameId || detectGameFromMessage(msg);
    if (gameId && gameGuides[gameId]) {
      return { text: `**${gameGuides[gameId].name} - SCORING**\n\n${gameGuides[gameId].scoring}`, isGameGuide: true };
    }
  }

  // Buttons
  if (msg.includes('button') || msg.includes('what does')) {
    const gameId = currentGameId || detectGameFromMessage(msg);
    if (gameId && gameGuides[gameId]) {
      return { text: `**${gameGuides[gameId].name} - BUTTONS**\n\n${gameGuides[gameId].buttons.map(b => `• **${b.name}**: ${b.action}`).join('\n')}`, isGameGuide: true };
    }
  }

  // Result calculation
  if (msg.includes('result') || msg.includes('calculat') || msg.includes('how') && msg.includes('win') || msg.includes('why') && msg.includes('lose')) {
    const gameId = currentGameId || detectGameFromMessage(msg);
    if (gameId && gameGuides[gameId]) {
      return { text: `**${gameGuides[gameId].name} - RESULTS**\n\n${gameGuides[gameId].resultCalculation}`, isGameGuide: true };
    }
  }

  // Example
  if (msg.includes('example') || msg.includes('show me') || msg.includes('demonstrate')) {
    const gameId = currentGameId || detectGameFromMessage(msg);
    if (gameId && gameGuides[gameId]) {
      return { text: `**${gameGuides[gameId].name} - EXAMPLE ROUND**\n\n${gameGuides[gameId].exampleRound}`, isGameGuide: true };
    }
  }

  // Game history
  if (msg.includes('history') || msg.includes('past game') || msg.includes('record')) {
    return { text: "Your game history and scores are saved in your Profile section. Scroll to the Account section to see your best scores, total coins, achievements, and game history." };
  }

  // HEAVEN Coins
  if (msg.includes('coin') || msg.includes('ocean coin')) {
    return { text: "HEAVEN Coins (also called Ocean Coins) are earned by playing games. Every game you play rewards coins based on your score. You can also earn coins through achievements. Your coin balance is shown in the Account section and in the Casino." };
  }

  // Leaderboard
  if (msg.includes('leaderboard') || msg.includes('rank')) {
    return { text: "The leaderboard ranks all players by their total HEAVEN Coins and game scores. Check the Account section to see your current rank and compare with other members." };
  }

  // Account
  if (msg.includes('account') || msg.includes('profile') || msg.includes('dashboard')) {
    return { text: "Your account dashboard is in the Profile section. It shows your HEAVEN Coins, game scores, achievements, and membership tier. You can also toggle sound and view your activity history there." };
  }

  // What is HEAVEN
  if (msg.includes('what') && msg.includes('heaven') || msg.includes('about') && msg.includes('heaven') || msg.includes('what is this')) {
    return { text: "HEAVEN (The Ocean Heaven) is an ultra-luxury cruise and resort experience. It features a luxury cruise ship with premium suites, a world-class spa, four fine-dining restaurants, an exclusive nightclub, a casino with table games and arcade games, pool and resort areas, and a membership program. Everything is designed to feel like a premium cinematic voyage." };
  }

  // Facilities
  if (msg.includes('facilit') || msg.includes('amenit') || msg.includes('available') || msg.includes('offer')) {
    return { text: "HEAVEN offers these facilities:\n\n• Luxury Suites (4 tiers)\n• Pool & Resort with infinity pool, cabanas, and beach access\n• Spa & Wellness with premium treatments\n• Fine Dining with 4 signature restaurants\n• The Ocean Club (exclusive lounge with signature drinks)\n• Casino with roulette, blackjack, slots, and dice\n• Arcade with 8 skill games\n• Voyage schedule with daily activities" };
  }

  // Cruise packages
  if (msg.includes('cruise') && (msg.includes('package') || msg.includes('price') || msg.includes('cost') || msg.includes('book'))) {
    return { text: "HEAVEN offers several cruise packages with different durations and suite options. Visit the Booking section to see available packages, dates, and pricing. You can also browse the Cruise & Resort section to explore individual suites and their nightly rates." };
  }

  // Booking
  if (msg.includes('book') || msg.includes('reserv')) {
    return { text: "To book your HEAVEN experience:\n\n1. Go to the Booking section\n2. Choose a cruise package\n3. Select your preferred dates\n4. Pick a suite type\n5. Confirm your reservation\n\nYou can also book individual experiences like spa sessions, pool cabanas, and activities directly from their sections." };
  }

  // Suites
  if (msg.includes('suite') || msg.includes('room') || msg.includes('stay')) {
    return { text: "HEAVEN offers 4 luxury suite tiers, each with unique features and pricing. Visit the Cruise & Resort section to see all suites with photos, descriptions, features, and nightly rates. You can book any suite directly from there." };
  }

  // Dining
  if (msg.includes('dining') || msg.includes('food') || msg.includes('eat') || msg.includes('restaurant') || msg.includes('menu')) {
    return { text: "HEAVEN has 4 signature restaurants, each with a unique menu. Go to the Fine Dining section to browse restaurants, view full menus, filter by category, and add items to your order cart. Your cart can be checked out from the cart icon in the navigation." };
  }

  // Membership
  if (msg.includes('membership') || msg.includes('tier') || msg.includes('join') || msg.includes('subscribe')) {
    return { text: "HEAVEN offers 3 membership tiers: Explorer, Voyager, and Admiral. Each tier includes different benefits like suite access, dining credits, spa sessions, and casino privileges. Visit the Membership section or The Ocean Club to see all tiers and join." };
  }

  // Location
  if (msg.includes('where') || msg.includes('location') || msg.includes('located') || msg.includes('address') || msg.includes('goa')) {
    return { text: "HEAVEN is based in Goa, India. The cruise departs from Goa's harbor. Full location details, contact information, and directions are available in the Booking section." };
  }

  // Return to game
  if (msg.includes('return') || msg.includes('back') || msg.includes('go back') || msg.includes('resume')) {
    return { text: "To return to your game, simply close this chat panel by tapping the X button. Your game will still be open in the background. If you exited the game, go back to the Casino & Games section and tap the game again." };
  }

  // Greeting
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg.includes('greet')) {
    return { text: "Welcome to HEAVEN! I'm your personal assistant. I can help you with:\n\n• Website navigation and information\n• Booking cruises and experiences\n• Understanding HEAVEN Coins and memberships\n• Learning how to play any game\n\nWhat would you like to know?" };
  }

  // Default
  return {
    text: "I can help you with HEAVEN website questions, booking, memberships, HEAVEN Coins, the leaderboard, and game guides. Try asking:\n\n• \"What is HEAVEN?\"\n• \"How do I book?\"\n• \"How do I play this game?\"\n• \"What are the rules?\"\n• \"How does scoring work?\"\n• \"What are HEAVEN Coins?\"\n\nOr tap one of the quick buttons below!",
  };
}

function detectGameFromMessage(msg: string): string | null {
  const gameKeywords: Record<string, string[]> = {
    'casino-roulette': ['roulette', 'wheel', 'red or black', 'spin the wheel'],
    'casino-blackjack': ['blackjack', '21', 'cards', 'dealer', 'hit or stand'],
    'casino-slots': ['slot', 'reel', 'jackpot', 'symbols'],
    'casino-dice': ['dice', 'craps', 'roll'],
    'reflex-grid': ['reflex', 'grid', 'glowing tile', 'tap tile'],
    'memory-flip': ['memory', 'flip', 'match pair', 'card match'],
    'reaction-rush': ['reaction', 'green', 'react', 'tap now'],
    'target-lock': ['target', 'crosshair', 'click target', 'moving target'],
    'path-finder': ['path', 'trace', 'glowing path'],
    'number-blast': ['number', 'sequence', 'tap number', 'ascending'],
    'perfect-timing': ['timing', 'stop marker', 'stop the', 'marker'],
    'light-sequence': ['light', 'pattern', 'repeat pattern', 'sequence of light'],
  };

  for (const [gameId, keywords] of Object.entries(gameKeywords)) {
    if (keywords.some((kw) => msg.includes(kw))) return gameId;
  }
  return null;
}

function formatGameGuide(guide: GameGuide): string {
  return `No problem! I'll explain it simply.

**HOW TO PLAY — ${guide.name}**

${guide.howToStart.map((s, i) => `${i + 1}. ${s}`).join('\n')}

**RULES**
${guide.rules.map((r) => `• ${r}`).join('\n')}

**SCORING**
${guide.scoring}

**BUTTONS**
${guide.buttons.map((b) => `• ${b.name}: ${b.action}`).join('\n')}

Want me to explain it with a simple example? Just ask!`;
}
