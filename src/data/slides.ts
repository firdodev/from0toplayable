import { Slide } from '@/types/slide';

export const slides: Slide[] = [
  // 1. COVER
  {
    type: 'cover',
    id: 'cover',
    title: 'From Zero to Playable',
    subtitle: 'Building Your First 2D Game in 90 Minutes',
    presenter: 'Firdeus Kasaj',
    date: 'UnyoCorp Game Dev Workshop 2025',
  },

  // 2. WHO AM I
  {
    type: 'two-column',
    id: 'who-am-i',
    title: 'Who Am I',
    leftTitle: 'Firdeus Kasaj',
    leftDescription: '20-year-old Founder & CEO of UnyoCorp. Started coding at age 4, now with 6+ years of professional game development experience building games for companies worldwide.',
    rightItems: [
      { title: 'Game Dev', description: '6+ years building games with Unity & Unreal' },
      { title: 'Global Projects', description: 'UK, Dubai, Germany, USA, India, Australia' },
      { title: 'EU Code Week Winner', description: 'Won 1st place among 15 countries with "Blite"' },
      { title: 'UnyoCorp', description: 'VR, Games & Mobile Apps since 2019' },
    ],
  },

  // 3. IMPACT JOKE
  {
    type: 'impact',
    id: 'joke-semicolon',
    title: 'The Truth',
    statement: '80% of game dev is finding the missing semicolon',
    subtext: 'The other 20% is wondering why it worked before',
  },

  // 4. WHAT ARE WE BUILDING
  {
    type: 'four-card-grid',
    id: 'what-building',
    title: "What We're Building Today",
    cards: [
      { number: 1, title: 'Flappy Bird', body: 'A classic 2D game everyone knows and loves' },
      { number: 2, title: 'Playable', body: 'Something you can share with friends today' },
      { number: 3, title: 'Fun', body: 'Tap to flap mechanics that feel satisfying' },
      { number: 4, title: 'Yours', body: 'A foundation to customize and expand' },
    ],
  },

  // 5. AGENDA
  {
    type: 'timeline',
    id: 'agenda',
    title: 'Workshop Agenda',
    steps: [
      { label: 'Phase 1', description: 'Concept' },
      { label: 'Phase 2', description: 'Setup' },
      { label: 'Phase 3', description: 'Prototype' },
      { label: 'Phase 4', description: 'Mechanics' },
      { label: 'Phase 5', description: 'Polish' },
      { label: 'Phase 6', description: 'Ship It' },
    ],
  },

  // 6. IMPACT
  {
    type: 'impact',
    id: 'but-first',
    title: 'But First...',
    statement: 'But first...',
    subtext: "Let's talk about what makes a game",
  },

  // 7. WHAT IS A GAME
  {
    type: 'impact',
    id: 'what-is-game',
    title: 'What Is a Game?',
    statement: 'What even is a game?',
  },

  // 8. WHAT MAKES A GAME
  {
    type: 'four-card-grid',
    id: 'what-makes-game',
    title: 'What Makes a Game',
    cards: [
      { number: 1, title: 'Goals', body: 'Something to achieve or work towards' },
      { number: 2, title: 'Rules', body: 'Constraints that create challenge' },
      { number: 3, title: 'Feedback', body: 'Response to player actions' },
      { number: 4, title: 'Fun', body: 'The reason players keep playing' },
    ],
  },

  // 9. DIFFERENT MINDSETS
  {
    type: 'two-column',
    id: 'mindsets',
    title: 'Different Mindsets',
    leftTitle: 'Indie Dev',
    leftDescription: 'Small teams, creative freedom, tight budgets, ship fast. This is our approach today!',
    rightItems: [
      { title: 'AAA', description: 'Large teams, big budgets, years of development' },
      { title: 'Mobile', description: 'Quick sessions, monetization focus' },
      { title: 'Hobbyist', description: 'Passion projects, learning focused' },
    ],
  },

  // 10. MY MINDSET
  {
    type: 'quote',
    id: 'my-mindset',
    title: 'My Mindset',
    quote: "A finished game is better than a perfect game that never ships.",
    attribution: 'Every Successful Indie Dev',
  },

  // 11. SECTION DIVIDER - Phase 1
  {
    type: 'section-divider',
    id: 'phase-1-divider',
    title: 'Phase 1',
    phaseNumber: 1,
    phaseTitle: 'Concept',
    description: 'Defining your game idea',
  },

  // 12. WHAT'S YOUR GAME ABOUT
  {
    type: 'four-card-grid',
    id: 'game-about',
    title: "What's Your Game About?",
    cards: [
      { number: 1, title: 'Core Fantasy', body: 'Be a bird navigating through pipes!' },
      { number: 2, title: 'One Sentence', body: 'Tap to flap, avoid the pipes, get high score' },
      { number: 3, title: 'Unique Hook', body: 'Simple but addictively challenging' },
      { number: 4, title: 'Scope', body: 'Perfect for a 90-minute workshop!' },
    ],
  },

  // 13. THE CORE LOOP
  {
    type: 'diagram',
    id: 'core-loop',
    title: 'The Core Loop',
    nodes: [
      { label: 'Tap', description: 'Player taps screen' },
      { label: 'Flap', description: 'Bird jumps up' },
      { label: 'Score', description: 'Pass through pipes' },
      { label: 'Repeat', description: 'Try to beat high score' },
    ],
    flowType: 'cycle',
  },

  // 14. IMPACT JOKE
  {
    type: 'impact',
    id: 'joke-2am',
    title: '2AM Ideas',
    statement: "Every game idea at 2am is a masterpiece",
    subtext: "Every game idea at 2pm is impossible",
  },

  // 15. SECTION DIVIDER - Phase 2
  {
    type: 'section-divider',
    id: 'phase-2-divider',
    title: 'Phase 2',
    phaseNumber: 2,
    phaseTitle: 'Setup',
    description: 'Getting Unity ready',
  },

  // 16. WELCOME TO UNITY
  {
    type: 'four-card-grid',
    id: 'welcome-unity',
    title: 'Welcome to Unity',
    cards: [
      { number: 1, title: 'Free', body: 'Free for personal use and small studios' },
      { number: 2, title: 'Powerful', body: 'Perfect for 2D games like Flappy Bird' },
      { number: 3, title: 'Community', body: 'Massive ecosystem and resources' },
      { number: 4, title: 'Flexible', body: 'Deploy to any platform' },
    ],
  },

  // 17. WHY UNITY
  {
    type: 'steps-list',
    id: 'why-unity',
    title: 'Why Unity?',
    steps: [
      { title: 'Industry Standard', description: 'Used by professionals and hobbyists alike' },
      { title: 'C# Language', description: 'Powerful but readable programming language' },
      { title: 'Asset Store', description: 'Thousands of free and paid resources' },
      { title: 'Documentation', description: 'Excellent learning resources available' },
    ],
  },

  // 18. SETTING UP
  {
    type: 'steps-list',
    id: 'setting-up',
    title: 'Setting Up Unity',
    steps: [
      { title: 'Download Unity Hub', description: 'The launcher for managing Unity versions' },
      { title: 'Install Editor', description: 'Get the latest LTS version (2022.3+)' },
      { title: 'Create 2D Project', description: 'Select the 2D template for Flappy Bird' },
      { title: 'Explore', description: 'Take a moment to look around the editor' },
    ],
  },

  // 19. UNITY EDITOR OVERVIEW
  {
    type: 'four-card-grid',
    id: 'editor-overview',
    title: 'Unity Editor Overview',
    cards: [
      { number: 1, title: 'Scene View', body: 'Where you build your 2D game world' },
      { number: 2, title: 'Game View', body: 'Preview of what players see' },
      { number: 3, title: 'Hierarchy', body: 'All objects in your scene' },
      { number: 4, title: 'Inspector', body: 'Properties of selected objects' },
    ],
  },

  // 20. IMPACT JOKE
  {
    type: 'impact',
    id: 'joke-install',
    title: 'Meanwhile...',
    statement: 'Unity is still installing...',
    subtext: "Let's grab coffee",
  },

  // 21. SECTION DIVIDER - Phase 3
  {
    type: 'section-divider',
    id: 'phase-3-divider',
    title: 'Phase 3',
    phaseNumber: 3,
    phaseTitle: 'Prototype',
    description: 'Building the foundation',
  },

  // 22. WHAT IS A PROTOTYPE
  {
    type: 'two-column',
    id: 'what-prototype',
    title: 'What Is a Prototype?',
    leftTitle: 'Definition',
    leftDescription: 'A rough, playable version of your core game mechanics. Not pretty, but functional. For Flappy Bird: bird + gravity + tap to flap!',
    rightItems: [
      { title: 'Fast', description: 'Built quickly to test ideas' },
      { title: 'Ugly', description: 'Placeholder art is totally fine' },
      { title: 'Testable', description: 'You can play it and learn' },
    ],
  },

  // 23. BUILD YOUR PLAYER
  {
    type: 'steps-list',
    id: 'build-player',
    title: 'Build Your Bird',
    steps: [
      { title: 'Create Sprite', description: 'Add a simple circle or bird image' },
      { title: 'Add Rigidbody2D', description: 'Enable gravity on your bird' },
      { title: 'Create Script', description: 'Add BirdController.cs for flapping' },
      { title: 'Test Flapping', description: 'Press play and tap to see it work!' },
    ],
  },

  // 24. UNITY GAME LOOP
  {
    type: 'diagram',
    id: 'unity-loop',
    title: 'Unity Game Loop',
    nodes: [
      { label: 'Awake()', description: 'Called once when created' },
      { label: 'Start()', description: 'Called before first frame' },
      { label: 'Update()', description: 'Called every frame' },
      { label: 'FixedUpdate()', description: 'For physics (use this!)' },
    ],
    flowType: 'vertical',
  },

  // 25. YOUR FIRST C# SCRIPT
  {
    type: 'code',
    id: 'first-script',
    title: 'Your First C# Script',
    filename: 'BirdController.cs',
    language: 'csharp',
    code: `using UnityEngine;

public class BirdController : MonoBehaviour
{
    public float flapForce = 6f;
    private Rigidbody2D rb;

    void Start()
    {
        rb = GetComponent<Rigidbody2D>();
    }

    void Update()
    {
        // Tap or click to flap
        if (Input.GetMouseButtonDown(0) ||
            Input.GetKeyDown(KeyCode.Space))
        {
            rb.linearVelocity = Vector2.up * flapForce;
        }
    }
}`,
  },

  // 26. IMPACT JOKE
  {
    type: 'impact',
    id: 'joke-moves',
    title: 'Victory!',
    statement: 'THE BIRD FLAPS!',
    subtext: "You're basically a game developer now",
  },

  // 27. SECTION DIVIDER - Phase 4
  {
    type: 'section-divider',
    id: 'phase-4-divider',
    title: 'Phase 4',
    phaseNumber: 4,
    phaseTitle: 'Mechanics',
    description: 'Adding gameplay',
  },

  // 28. WHAT ARE MECHANICS
  {
    type: 'four-card-grid',
    id: 'what-mechanics',
    title: 'Flappy Bird Mechanics',
    cards: [
      { number: 1, title: 'Flap', body: 'Tap to make the bird jump upward' },
      { number: 2, title: 'Gravity', body: 'Bird constantly falls down' },
      { number: 3, title: 'Pipes', body: 'Obstacles to navigate through' },
      { number: 4, title: 'Score', body: 'Points for passing each pipe' },
    ],
  },

  // 29. ADDING YOUR FIRST MECHANIC
  {
    type: 'steps-list',
    id: 'first-mechanic',
    title: 'Adding Pipes',
    steps: [
      { title: 'Create Pipe Sprites', description: 'Green rectangles, top and bottom' },
      { title: 'Add Colliders', description: 'BoxCollider2D for collision detection' },
      { title: 'Make Them Move', description: 'Pipes scroll from right to left' },
      { title: 'Spawn System', description: 'Instantiate new pipes over time' },
    ],
  },

  // 30. UNITY PHYSICS
  {
    type: 'four-card-grid',
    id: 'unity-physics',
    title: 'Unity 2D Physics',
    cards: [
      { number: 1, title: 'Rigidbody2D', body: 'Enables gravity and physics on bird' },
      { number: 2, title: 'Collider2D', body: 'Define hitboxes for collision' },
      { number: 3, title: 'Triggers', body: 'Score zone between pipes' },
      { number: 4, title: 'OnCollision', body: 'Detect when bird hits pipe = game over' },
    ],
  },

  // 31. PLAYTESTING
  {
    type: 'steps-list',
    id: 'playtesting',
    title: 'Playtesting',
    steps: [
      { title: 'Play Your Own Game', description: 'First tester is always you' },
      { title: 'Watch Others Play', description: 'Observe without helping' },
      { title: 'Take Notes', description: 'Write down what you see' },
      { title: 'Prioritize Fixes', description: 'Fix the biggest problems first' },
    ],
  },

  // 32. IMPACT JOKE
  {
    type: 'impact',
    id: 'joke-playtest',
    title: 'The First Rule',
    statement: "Never tell a playtester what to do",
    subtext: "Then watch them crash into the first pipe",
  },

  // 33. SECTION DIVIDER - Phase 5
  {
    type: 'section-divider',
    id: 'phase-5-divider',
    title: 'Phase 5',
    phaseNumber: 5,
    phaseTitle: 'Polish',
    description: 'Making it feel good',
  },

  // 34. WHAT IS POLISH
  {
    type: 'two-column',
    id: 'what-polish',
    title: 'What Is Polish?',
    leftTitle: 'The Magic',
    leftDescription: "Polish is what separates 'it works' from 'it feels amazing'. Small details that make Flappy Bird so satisfying!",
    rightItems: [
      { title: 'Juice', description: 'Screen shake, particles, sound' },
      { title: 'Feedback', description: 'Response to every flap and hit' },
      { title: 'Flow', description: 'Smooth animations everywhere' },
    ],
  },

  // 35. QUICK WINS IN UNITY
  {
    type: 'four-card-grid',
    id: 'quick-wins',
    title: 'Quick Wins for Flappy Bird',
    cards: [
      { number: 1, title: 'Bird Rotation', body: 'Tilt bird based on velocity' },
      { number: 2, title: 'Particles', body: 'Feathers on death, sparkles on score' },
      { number: 3, title: 'Sound Effects', body: 'Flap, score, and crash sounds' },
      { number: 4, title: 'Screen Shake', body: 'Quick shake when hitting pipes' },
    ],
  },

  // 36. GAME FEEL DIAGRAM
  {
    type: 'diagram',
    id: 'game-feel',
    title: 'Game Feel',
    nodes: [
      { label: 'Tap', description: 'Player presses' },
      { label: 'Flap', description: 'Instant response' },
      { label: 'Sound', description: 'Satisfying "whoosh"' },
      { label: 'Joy', description: 'Player feels good' },
    ],
    flowType: 'horizontal',
  },

  // 37. ADDING UI IN UNITY
  {
    type: 'steps-list',
    id: 'adding-ui',
    title: 'Adding UI',
    steps: [
      { title: 'Create Canvas', description: 'The container for all UI elements' },
      { title: 'Score Display', description: 'Big number in the center top' },
      { title: 'High Score', description: 'Track and display best score' },
      { title: 'Restart Button', description: 'Tap to play again after game over' },
    ],
  },

  // 38. IMPACT JOKE
  {
    type: 'impact',
    id: 'joke-polish',
    title: 'Polish Stats',
    statement: '10% of dev time = 90% of the feel',
    subtext: "Don't skip the polish phase!",
  },

  // 39. SECTION DIVIDER - Phase 6
  {
    type: 'section-divider',
    id: 'phase-6-divider',
    title: 'Phase 6',
    phaseNumber: 6,
    phaseTitle: 'Ship It',
    description: 'Getting your game out there',
  },

  // 40. BUILD AND EXPORT
  {
    type: 'four-card-grid',
    id: 'build-export',
    title: 'Build and Export',
    cards: [
      { number: 1, title: 'WebGL', body: 'Play directly in browser - easiest to share!' },
      { number: 2, title: 'Windows', body: 'Desktop executable for PC' },
      { number: 3, title: 'Android', body: 'APK for mobile devices' },
      { number: 4, title: 'iOS', body: 'For iPhone and iPad' },
    ],
  },

  // 41. SHARE YOUR GAME
  {
    type: 'steps-list',
    id: 'share-game',
    title: 'Share Your Game',
    steps: [
      { title: 'itch.io', description: 'Best platform for indie games' },
      { title: 'Game Jolt', description: 'Another great indie platform' },
      { title: 'Social Media', description: 'Share devlogs and gameplay clips' },
      { title: 'Communities', description: 'Reddit, Discord, game dev forums' },
    ],
  },

  // 42. WHAT COMES NEXT
  {
    type: 'timeline',
    id: 'what-next',
    title: 'What Comes Next',
    steps: [
      { label: 'Today', description: 'Finish Flappy Bird' },
      { label: 'Week 1', description: 'Add power-ups' },
      { label: 'Week 2', description: 'Polish & themes' },
      { label: 'Week 3', description: 'Publish online' },
      { label: 'Beyond', description: 'Make more games!' },
    ],
  },

  // 43. KEY TAKEAWAYS
  {
    type: 'steps-list',
    id: 'takeaways',
    title: 'Key Takeaways',
    steps: [
      { title: 'Start Small', description: 'Your first game should be tiny (like Flappy Bird!)' },
      { title: 'Finish Games', description: 'A finished game teaches more than ten started ones' },
      { title: 'Playtest Often', description: 'Get feedback early and frequently' },
      { title: 'Polish Matters', description: 'Small details make big differences' },
      { title: 'Ship It', description: 'Done is better than perfect' },
    ],
  },

  // 44. IMPACT
  {
    type: 'impact',
    id: 'most-important',
    title: 'Most Important',
    statement: 'But most importantly...',
  },

  // 45. IMPACT
  {
    type: 'impact',
    id: 'just-ship',
    title: 'Just Ship It',
    statement: 'just ship it.',
    subtext: 'Your game is waiting to exist',
  },

  // 46. Q&A
  {
    type: 'qa',
    id: 'qa',
    title: 'Q&A',
    mainText: 'Questions?',
    subText: "Let's discuss!",
  },

  // 47. THANK YOU
  {
    type: 'qa',
    id: 'thank-you',
    title: 'Thank You',
    mainText: 'Thank You!',
    subText: '@firdo.dev | firdeus.kasaj@unyocorp.com | unyocorp.com',
  },
];
