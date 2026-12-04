// Blog content. Static data only — rendered at build time by
// src/pages/blog/index.astro and src/pages/blog/[slug].astro.
//
// Section shape:
//   { heading, paragraphs: string[], list?: string[], table?: { head: string[], rows: string[][] },
//     callout?: string }
//
// Optional post fields:
//   ctaHref / ctaLabel — send the closing button to the landing page that
//   matches the guide instead of the generic /photobooth.
//
// Keep guidance honest: no invented statistics, no fake testimonials.

export const blogPosts = [
  {
    slug: 'how-to-take-better-photo-booth-pictures',
    title: 'Better Photo Booth Pictures: Lighting, Angles, Poses | SnapGrid',
    description:
      'A practical fix list for photo booth pictures that come out dark, shiny or awkward. Nine changes, ordered by how much they improve the result.',
    h1: 'How to Take Better Photo Booth Pictures',
    category: 'Guides',
    readingTime: 8,
    date: '2026-12-04',
    intro:
      'Almost every disappointing photo booth strip fails for one of four reasons: the light is behind you, the camera is below your chin, the frame is full of ceiling, or you froze at the countdown. None of those are about the camera you own. This guide fixes them in order of impact.',
    keyTakeaways: [
      'Face your light source — a window or a lamp at eye height, never behind you.',
      'Raise the camera to eye level or slightly above; the laptop-on-a-desk angle is the single most unflattering default.',
      'Decide your pose before the countdown starts, not during it.',
      'Fill the frame with people, not ceiling and floor.',
    ],
    sections: [
      {
        heading: '1. Face the light, do not sit under it',
        paragraphs: [
          'The most common failure is overhead lighting. A ceiling fixture throws shadows into eye sockets and makes foreheads and noses shine. The second most common is a bright window behind the subject, which turns the face into a silhouette because the camera exposes for the bright background.',
          'Turn 90 degrees so a window or lamp is in front of you rather than behind you. If the room has only overhead light, stand a lamp on a shelf at roughly eye height and point it at a wall — the bounce is soft, even and free of the hard shadow line a bare bulb gives you.',
        ],
        list: [
          'Best: window light from the side, face turned toward it.',
          'Good: a lamp at eye height bounced off a white wall or ceiling.',
          'Workable: a ring light on its lowest setting, one arm away from your face.',
          'Avoid: ceiling-only light, or your back to a window.',
        ],
      },
      {
        heading: '2. Get the camera to eye level — or just above',
        paragraphs: [
          'A laptop on a desk puts the lens roughly at chest height, looking up your nose. That angle widens the jaw and exaggerates nostrils. Put the laptop on a stack of books, or prop the phone against something, until the lens sits level with your eyes.',
          'Slightly above eye level — maybe five degrees — is the most forgiving angle for most faces. It slims the lower face and makes the eyes read larger. More than that starts to look like a security camera.',
        ],
      },
      {
        heading: '3. Frame tight and keep the background boring',
        paragraphs: [
          'Photo strips are small. A full-body shot at photobooth distance leaves a head that is barely a centimetre tall in the final print. Frame from mid-chest up, and let people overlap shoulders instead of lining up shoulder to shoulder.',
          'Then look at what is behind you. A bright doorway, a TV, a mirror or a pile of laundry will pull the eye away from the faces. A plain wall, a curtain or a corner is enough — you do not need a studio backdrop.',
        ],
        callout:
          'Quick test: take one photo, look at it, and ask whether your eye goes to a face first. If it goes to a bright rectangle behind you, move.',
      },
      {
        heading: '4. Prepare for the countdown',
        paragraphs: [
          'SnapGrid counts three seconds per shot. That is enough to breathe and commit, and not enough to invent a pose. Decide the four poses before you start: something neutral, something with a hand near the face, something with a prop, something that reads as a reaction.',
          'Two habits make the set look intentional rather than accidental: change at least one thing between frames (tilt, hand, expression, who is in front), and keep your eyes on the lens rather than the preview. Looking at yourself reads as distracted in every frame it happens.',
        ],
      },
      {
        heading: '5. What to wear, and what to avoid',
        paragraphs: [
          'Solid colours, one or two of them, with some contrast against the background. Fine stripes and small checks moiré badly at strip resolution — the pattern fights the pixels and produces a shimmering mess that looks like a compression artefact.',
          'Pure white on a white wall disappears. All black in a dim room turns into one silhouette. If the outfit matters, put a coloured frame around the strip so the edges separate from the shirt.',
        ],
      },
      {
        heading: '6. Phone camera versus webcam',
        paragraphs: [
          'A modern phone rear camera beats almost any laptop webcam, but you cannot see the framing. A phone front camera is usually better than a laptop webcam and lets you watch yourself. A laptop webcam is the most convenient and the least flattering — it is wide-angle and close, which is the combination that distorts faces most.',
          'Practical rule: if you are alone, use the phone front camera in good window light. If you are a group, use whichever device lets everyone see the countdown — the group energy matters more than the sensor.',
        ],
      },
      {
        heading: '7. The 60-second reset',
        paragraphs: [
          'Before the first shot: close the curtains behind you if they are blowing out the exposure, move the chair back until your head sits in the upper third, clear the desk of anything reflective, and switch the room light to the warmest setting you have. That is a minute of work for a strip you will keep.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why do my photo booth pictures look dark?',
        a: 'Usually the bright thing is behind you, so the camera exposes for the window and your face goes dark. Turn around so the light is in front of you and shoot again.',
      },
      {
        q: 'Should I use a ring light?',
        a: 'Only on a low setting and at arm’s length. A bright ring light at close range flattens the face and leaves a visible circular catchlight in both eyes.',
      },
      {
        q: 'How do I stop blinking in the photos?',
        a: 'Watch the countdown number rather than the preview, and blink deliberately just before the last second. Closed-mouth smiles that reach the eyes also survive a badly timed frame better than open-mouth ones.',
      },
      {
        q: 'Do filters fix bad lighting?',
        a: 'No. A filter changes colour and contrast; it cannot recover detail that the sensor never captured. Fix the light first, then pick the filter.',
      },
    ],
    related: ['photo-booth-pose-ideas', 'vintage-film-look-guide', 'photo-strip-sizes-and-dimensions'],
  },
  {
    slug: 'photo-strip-sizes-and-dimensions',
    title: 'Photo Strip Sizes and Dimensions: 2×6, 1.5×6 and Pixels | SnapGrid',
    description:
      'Every photo strip size in inches, millimetres and pixels at 300 DPI, plus the frame sizes and export settings that stop prints coming out cropped or blurry.',
    h1: 'Photo Strip Sizes and Dimensions',
    category: 'Printing',
    readingTime: 7,
    date: '2026-12-04',
    intro:
      'A photo strip is not one size. The classic booth strip is 2 × 6 inches, Korean four-cut strips often run narrower, and a strip designed for Instagram is a completely different aspect ratio. Getting this wrong is why prints arrive cropped or soft. Here are the numbers that matter.',
    keyTakeaways: [
      'Classic booth strip: 2 × 6 in (51 × 152 mm), or 600 × 1800 px at 300 DPI.',
      'Narrow four-cut strip: 1.5 × 6 in (38 × 152 mm), or 450 × 1800 px at 300 DPI.',
      'Print at 300 DPI. Below 200 DPI the faces go soft at arm’s length.',
      'Instagram Story is 9:16, feed portrait is 4:5 — neither is a 1:3 strip.',
    ],
    sections: [
      {
        heading: 'The standard sizes',
        paragraphs: [
          'Photo booth paper is traditionally a 2-inch roll, and four frames stacked gives a 6-inch strip. That is the shape people recognise. Everything else is a variation on it.',
        ],
        table: {
          head: ['Format', 'Inches', 'Millimetres', 'Pixels @ 300 DPI'],
          rows: [
            ['Classic 4-cut strip', '2 × 6', '51 × 152', '600 × 1800'],
            ['Narrow 4-cut strip', '1.5 × 6', '38 × 152', '450 × 1800'],
            ['Wide 3-cut strip', '2 × 4.5', '51 × 114', '600 × 1350'],
            ['2 × 2 grid', '4 × 4', '102 × 102', '1200 × 1200'],
            ['Polaroid / instant card', '2.1 × 3.5', '54 × 89', '630 × 1050'],
            ['Instagram Story', '—', '—', '1080 × 1920'],
            ['Instagram feed portrait', '—', '—', '1080 × 1350'],
          ],
        },
      },
      {
        heading: 'Why 300 DPI is the number to remember',
        paragraphs: [
          'DPI is just pixels divided by inches. A 600-pixel-wide image printed two inches wide is 300 DPI and looks sharp. Print the same file four inches wide and it is 150 DPI, which looks soft — the printer is stretching information that is not there.',
          'The rule that follows: choose the print size first, then export. If you export a 600 px strip and print it at 4 inches, no amount of printer resolution recovers the missing pixels.',
        ],
        callout:
          'SnapGrid exports are generated from a canvas at 2× the on-screen preview, which comfortably clears 300 DPI at 2 × 6 inches. If you need a bigger print, scale up in an image editor rather than stretching the browser export.',
      },
      {
        heading: 'Margins are part of the design',
        paragraphs: [
          'A booth strip has three margins: an outer border, a gutter between frames, and a wider bottom strip for the caption or logo. The bottom strip is what makes a strip look like a strip rather than a collage — a 2 × 6 print typically reserves 0.5 in at the bottom for text.',
          'If you are cutting by hand, add 2 mm of bleed beyond each edge on the artwork. Printers cannot print to the edge of the paper, so a full-bleed design either gets a white border or gets cropped.',
        ],
      },
      {
        heading: 'Choosing an aspect ratio for social',
        paragraphs: [
          'A 1:3 strip dropped into a 9:16 Story gets letterboxed with big empty bands, and Instagram will crop it further if you let it. Two better options: export at 1080 × 1920 with the strip centred on a coloured background, or split the strip into its four frames as a carousel.',
          'For the feed, 1080 × 1350 (4:5) takes the most vertical space without being cropped. Square 1080 × 1080 is the safest if the same file goes to several platforms.',
        ],
      },
      {
        heading: 'Quick reference for printing at home',
        paragraphs: [
          'Consumer photo paper comes as 4 × 6. Two 2 × 6 strips fit on one sheet side by side with no waste, which is why the two-up layout is the standard home printing trick.',
        ],
        list: [
          'Paper: 4 × 6 in glossy or matte photo paper.',
          'Layout: two 2 × 6 strips, rotated so both fit in one pass.',
          'Printer setting: “photo”, “borderless” if supported, highest quality.',
          'Cut: scalpel and steel ruler beat scissors every time for a straight edge.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the standard photo strip size?',
        a: '2 × 6 inches (51 × 152 mm). At 300 DPI that is 600 × 1800 pixels.',
      },
      {
        q: 'How many pixels do I need for a 2 × 6 print?',
        a: '600 × 1800 pixels at 300 DPI. 300 × 900 at 150 DPI will print but looks soft.',
      },
      {
        q: 'Can I print a 2 × 6 strip on a home printer?',
        a: 'Yes. Print two strips side by side on one 4 × 6 sheet, then cut. Most home photo printers handle 4 × 6 photo paper without special settings.',
      },
      {
        q: 'What size is an Instagram Story?',
        a: '1080 × 1920 pixels (9:16). A photo strip needs to be placed on a background at that size rather than stretched to fill it.',
      },
    ],
    related: ['how-to-print-photo-strips-at-home', 'instagram-story-photo-strip-sizes', 'how-to-take-better-photo-booth-pictures'],
  },
  {
    slug: 'how-to-print-photo-strips-at-home',
    title: 'How to Print Photo Strips at Home: Settings That Work | SnapGrid',
    description:
      'Step-by-step home printing for photo strips: paper, printer settings, two-up 4×6 layouts, colour correction and clean cutting without a guillotine.',
    h1: 'How to Print Photo Strips at Home',
    category: 'Printing',
    readingTime: 8,
    date: '2026-12-04',
    intro:
      'Home printing goes wrong in predictable ways: the printer scales the image to fit, the colours come out dull, or the cut edge wanders. All three are fixable with settings rather than equipment. This is the full workflow, from export to finished strip.',
    keyTakeaways: [
      'Turn off “fit to page” — it silently resizes and softens your strip.',
      'Print two strips per 4 × 6 sheet; it is the cheapest and straightest layout.',
      'Let prints dry for a minute before cutting, especially on glossy paper.',
      'A steel ruler and scalpel beat any consumer trimmer for a clean edge.',
    ],
    sections: [
      {
        heading: 'Step 1: export at the right size',
        paragraphs: [
          'Export from SnapGrid at full resolution and check the pixel dimensions before printing. For a 2 × 6 strip you want at least 600 × 1800 pixels. If your file is smaller, print smaller rather than stretching it.',
        ],
      },
      {
        heading: 'Step 2: build a two-up sheet',
        paragraphs: [
          'Open any image editor — even the basic one that ships with your OS — and create a 4 × 6 inch canvas at 300 DPI, which is 1200 × 1800 pixels. Place two 600 × 1800 strips side by side. Save as PNG or maximum-quality JPEG.',
          'Why bother? Because 4 × 6 photo paper is cheap and universally supported, and a two-up sheet means the printer only has to handle one paper size. It also halves the paper cost per strip.',
        ],
        callout:
          'If your printer supports borderless printing, keep 2 mm of margin inside the canvas anyway. Borderless on some models stretches the image by a fraction of a percent, which shifts a tight cut line.',
      },
      {
        heading: 'Step 3: printer settings',
        paragraphs: [
          'The defaults are wrong for photos. Set these explicitly instead of trusting the driver.',
        ],
        list: [
          'Paper type: photo paper, glossy or matte to match what is loaded.',
          'Quality: highest available, “best” or “maximum DPI”.',
          'Scaling: 100% / actual size. Never “fit to page”.',
          'Colour: let the printer manage colour unless you have a calibrated profile.',
          'Borderless: on only if your model handles it without stretching.',
        ],
      },
      {
        heading: 'Step 4: colour that matches the screen',
        paragraphs: [
          'Screens are bright and printers are not, so a print will usually look darker and slightly duller than the preview. Two adjustments close most of the gap: raise brightness by roughly 5% before printing, and accept that saturated neons will print muddy on any consumer inkjet.',
          'If you print regularly, print one test strip with a few skin tones and a neutral grey, keep it next to the monitor, and adjust to that rather than to what looks right on screen.',
        ],
      },
      {
        heading: 'Step 5: dry, then cut',
        paragraphs: [
          'Inkjet prints are still wet when they leave the printer. Give them a minute, and avoid stacking them face to face. For the cut, tape or clamp a steel ruler along the line and pull a scalpel or craft knife along it in one pass — several light passes give a ragged edge, one firm pass gives a clean one.',
          'Cut with the print face up on a cutting mat, and cut from the outside in so the last cut is the one that frees the strip.',
        ],
      },
      {
        heading: 'What paper to buy',
        paragraphs: [
          'Glossy photo paper gives the punchiest colour and the closest match to a real booth strip. Matte looks more like a design print and hides fingerprints better. Avoid plain office paper — it absorbs ink, curls, and makes every colour look washed out.',
          'For strips you plan to handle a lot, a heavier stock (200 gsm and up) feels closer to a real print and curls less.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is my printed photo strip blurry?',
        a: 'Almost always scaling. Check that the print dialog is set to 100% or actual size, and confirm the file is at least 600 × 1800 pixels for a 2 × 6 inch print.',
      },
      {
        q: 'Can I print photo strips on a normal printer?',
        a: 'Yes, on any inkjet that accepts 4 × 6 photo paper. Print two strips per sheet and cut them apart.',
      },
      {
        q: 'Why do prints look darker than the screen?',
        a: 'Monitors emit light and paper reflects it, so prints read darker. Raise brightness around 5% before printing and avoid relying on neon colours.',
      },
      {
        q: 'Glossy or matte?',
        a: 'Glossy for punchy colour and a classic booth look, matte for a design-print look and fewer fingerprints.',
      },
    ],
    related: ['photo-strip-sizes-and-dimensions', 'what-to-do-with-photo-strips', 'how-to-take-better-photo-booth-pictures'],
  },
  {
    slug: 'best-online-photo-booths-2026',
    title: 'Best Online Photo Booths in 2026, Compared Honestly | SnapGrid',
    description:
      'A side-by-side comparison of SnapGrid, BopBooth, RollBooth, LensBooth and Picapica on layouts, filters, privacy, exports and price.',
    h1: 'Best Online Photo Booths in 2026, Compared Honestly',
    category: 'Comparison',
    readingTime: 9,
    date: '2026-12-04',
    intro:
      'There are now dozens of browser photo booths and most of them do the same four things. The differences that actually matter are how many layouts you get, whether filters survive the download, whether anything is uploaded, and whether a group can shoot together from different places. This comparison covers the five that come up most often.',
    keyTakeaways: [
      'SnapGrid wins on layout clarity and watermark-free PNG/PDF export with zero tracking.',
      'BopBooth wins on sticker volume and built-in AI background removal.',
      'RollBooth wins on filter variety and has a remote booth for friends in different places.',
      'LensBooth wins for long-distance couples and has by far the deepest written guides.',
      'All five process photos locally in the browser — none of them upload your camera feed.',
    ],
    sections: [
      {
        heading: 'At a glance',
        paragraphs: [
          'Figures below are from each site’s own published documentation in December 2026. Feature counts move; the structural differences do not.',
        ],
        table: {
          head: ['Booth', 'Layouts', 'Filters', 'Local processing', 'Watermark', 'Best at'],
          rows: [
            ['SnapGrid', '11', '20', 'Yes', 'None', 'Clean strips, PDF export, no tracking'],
            ['BopBooth', '17', '27', 'Yes', 'None', 'Stickers (70+) and AI background removal'],
            ['RollBooth', '23 + 39 frames', '45', 'Yes', 'Optional stamp', 'Filter variety, remote booth, meme strips'],
            ['LensBooth', '20 strip styles + 4 frames', '—', 'Yes', 'None', 'Duo/Squad synced booths, 3D world, long guides'],
            ['Picapica', 'Few', 'Basic', 'Yes', 'Reported yes', 'Fastest plain four-shot strip, QR sharing'],
          ],
        },
      },
      {
        heading: 'SnapGrid — the clean, private choice',
        paragraphs: [
          'SnapGrid is deliberately narrow: eleven layouts, twenty live filters, stickers, doodles, captions, and export as PNG or a real PDF. There is no account, no analytics, no cookie banner, and no watermark. The PDF export is unusual — most browser booths only give you a PNG, which then has to be placed on a page manually if you want to print.',
          'Where it loses: no AI background removal, no animated GIF export, and no remote multi-person booth. If those are your priority, one of the others fits better.',
        ],
      },
      {
        heading: 'BopBooth — the sticker and effects booth',
        paragraphs: [
          'BopBooth is the most feature-dense of the group: seventeen layouts including Korean four-cut, nine-cut photo dump and a GIF boomerang, twenty-seven filters, seventy-plus draggable stickers, and an in-browser AI background remover that cuts the subject out and replaces the background with a solid colour.',
          'Its frames lean hard into Y2K and Coquette aesthetics. If you want a strip that looks decorated rather than photographed, this is the closest match.',
        ],
      },
      {
        heading: 'RollBooth — the widest range of looks',
        paragraphs: [
          'RollBooth ships forty-five live filters, twenty-three layouts and thirty-nine frames, plus a frame builder that lets you place photo slots anywhere on a 9:16, 4:5, 1:1 or 2:6 canvas. Its Gen Z Blend layout removes the gutters between frames so the images fade into each other, which is a genuinely different look rather than a recolour.',
          'It also has the only meme booth of the group — the meme appears on the camera before each countdown and the finished strip pairs your photo with it. A remote booth connects two to four people for one shared strip.',
        ],
      },
      {
        heading: 'LensBooth — for shooting together, apart',
        paragraphs: [
          'LensBooth’s differentiator is synchronisation. A Duo Booth pairs two people over WebRTC with a shared six-character room code and fires both shutters on the same countdown; Squad Booth extends that to a group. The result is a single strip with everyone in it, which none of the other four do as cleanly.',
          'It also publishes forty-eight guides on technique, occasions and printing — the deepest content library in this category, and the reason it ranks for questions the others ignore.',
        ],
      },
      {
        heading: 'Picapica — the fast path',
        paragraphs: [
          'Picapica is the one to reach for when you want a plain four-shot strip in under a minute with no decisions. It has the fewest options and, according to third-party comparisons, a watermark on output. Speed is the whole product.',
        ],
      },
      {
        heading: 'How to choose',
        paragraphs: [
          'Decide by the constraint, not the feature list.',
        ],
        list: [
          'You need a printable file: SnapGrid (PDF) or LensBooth (300 DPI strips).',
          'You want heavy decoration: BopBooth or RollBooth.',
          'You want an unusual filter: RollBooth.',
          'You are two people in different cities: LensBooth or RollBooth.',
          'You want no tracking and no account pressure: SnapGrid.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which online photo booth is actually free?',
        a: 'All five compared here are free to use. Picapica and BopBooth have been reported to add a watermark depending on the export path; SnapGrid, RollBooth and LensBooth state that downloads are watermark-free.',
      },
      {
        q: 'Do online photo booths upload my photos?',
        a: 'The five compared here all state that photos are processed locally in the browser. That claim is verifiable in the page source — look for canvas operations and the absence of upload requests in the network tab.',
      },
      {
        q: 'Which one has the most layouts?',
        a: 'RollBooth, with twenty-three layouts plus thirty-nine frames. BopBooth is second at seventeen.',
      },
      {
        q: 'Can two people use a photo booth from different places?',
        a: 'Yes — LensBooth Duo and Squad Booth, and RollBooth’s remote booth, both synchronise a countdown across browsers so everyone appears in one strip.',
      },
    ],
    related: ['how-to-take-better-photo-booth-pictures', '4-cut-korean-photo-strip-guide', 'vintage-film-look-guide', 'photo-booth-on-your-phone'],
  },
  {
    slug: 'photo-booth-pose-ideas',
    title: '40 Photo Booth Pose Ideas for Groups, Couples, Solo | SnapGrid',
    description:
      'Forty poses that work in a three-second countdown, sorted by group size and by how much room you have — plus the three poses that always look awkward.',
    h1: '40 Photo Booth Pose Ideas',
    category: 'Ideas',
    readingTime: 7,
    date: '2026-12-04',
    intro:
      'A pose has to survive a three-second countdown. Anything that needs a mirror, precise hand placement or a costume change will not. These forty are grouped by who is in the frame and how much space you have, and every one of them reads clearly at strip size.',
    keyTakeaways: [
      'Change one thing per frame — hand, tilt, expression or who is in front.',
      'Overlap shoulders instead of standing in a line.',
      'Keep hands away from the middle of your face; they read as a blob at strip size.',
      'Four frames tell a tiny story better than four versions of the same smile.',
    ],
    sections: [
      {
        heading: 'Solo, four-frame sequence',
        paragraphs: [
          'A single person in four frames works best as a small narrative: neutral, then a change, then a reaction, then a closing beat.',
        ],
        list: [
          'Neutral stare, small smile, laugh, hand over mouth.',
          'Look away, look back, wink, chin on fist.',
          'Adjust collar, fix hair, peace sign, shrug.',
          'Serious, raise one eyebrow, point at the lens, double thumbs up.',
          'Hold a mug, sip, look surprised, put it down.',
          'Book over face, lower it, smile, cover eyes.',
          'Turn sideways, look back over shoulder, face front, tilt head.',
          'Frame face with both hands, one hand, peace sign at cheek, wave.',
        ],
      },
      {
        heading: 'Couples',
        paragraphs: [
          'Two people need asymmetry. If both face the camera square-on, the frame reads like a passport photo.',
        ],
        list: [
          'Forehead to forehead, then pull back laughing.',
          'One behind the other, chin on shoulder.',
          'Back to back, arms crossed, then turn in.',
          'Interlocked fingers held up between you.',
          'One kissing the other’s cheek while the other pretends to object.',
          'Both looking at each other instead of the lens.',
          'Pinky promise, then both pull a face.',
          'One lifting the other’s hand like a dancing dip.',
        ],
      },
      {
        heading: 'Groups of three or more',
        paragraphs: [
          'The rule for groups: nobody stands in a straight line, and somebody is always lower than everybody else. Squatting, kneeling or leaning in creates the V shape that makes a group photo work.',
        ],
        list: [
          'Tallest in the middle, two shorter leaning in.',
          'Everyone leaning in toward the centre like a huddle.',
          'One person in front, kneeling, arms out.',
          'Staggered heights: standing, sitting, crouching.',
          'All look at the person on the left, then the right.',
          'Arms over each other’s shoulders, then a jump.',
          'Serious faces for one frame, chaos for the next.',
          'Everyone points at a different corner of the frame.',
        ],
      },
      {
        heading: 'Poses that use a prop',
        paragraphs: [
          'Props give your hands something to do, which solves the most common awkwardness. Anything already in the room works: a mug, a book, sunglasses, a scarf, a plant, a hat.',
        ],
        list: [
          'Sunglasses on, sunglasses down, sunglasses on the head, holding them.',
          'Book covering half the face, then lowered.',
          'Mug held with both hands, then raised like a toast.',
          'Scarf wrapped, thrown over one shoulder, held out.',
          'Hat on, tilted, held over the chest, on the other person.',
          'A single flower or leaf held near the face.',
          'Phone up as if taking a photo of the camera.',
          'A framed picture held up next to your face.',
        ],
      },
      {
        heading: 'Three poses that always look awkward',
        paragraphs: [
          'Learn these so you can avoid them rather than discover them in the finished strip.',
        ],
        list: [
          'The flat open palm toward the lens — it reads as a stop sign at strip size.',
          'The full-length jump — the shutter almost never catches the apex.',
          'The hand covering the mouth and nose together — it merges into an unreadable shape.',
        ],
      },
      {
        heading: 'A four-frame structure that always works',
        paragraphs: [
          'If you cannot decide, use this template: frame one is neutral and centred, frame two introduces a prop or a hand, frame three is the reaction or the laugh, frame four is the closing pose — often the most composed of the set.',
          'Because strips read top to bottom, the sequence matters more than any individual frame. Put your best frame third, where the eye lands after the initial scan.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many poses do I need for four photos?',
        a: 'Four distinct ones. Repeating the same smile four times is the single most common reason a strip feels flat.',
      },
      {
        q: 'What if I feel awkward in photos?',
        a: 'Give your hands a job — hold a mug, adjust a collar, touch your hair. Almost all photo awkwardness is hands with nothing to do.',
      },
      {
        q: 'What should a group of five do?',
        a: 'Nobody in a straight line, one person lower than the rest, and everyone leaning toward the centre. That shape reads clearly even at strip size.',
      },
    ],
    related: ['how-to-take-better-photo-booth-pictures', 'photo-strip-caption-ideas', '4-cut-korean-photo-strip-guide', 'graduation-photo-booth-ideas'],
  },
  {
    slug: 'instagram-story-photo-strip-sizes',
    title: 'How to Post Photo Strips on Instagram Without Cropping | SnapGrid',
    description:
      'Exact canvas sizes for Instagram Stories, feed posts and carousels, the safe zones that keep captions visible, and how to stop recompression.',
    h1: 'How to Post Photo Strips on Instagram Without Cropping',
    category: 'Guides',
    readingTime: 6,
    date: '2026-12-04',
    intro:
      'A photo strip is roughly 1:3. Instagram’s Story is 9:16 and the feed is 4:5. Post the strip directly and either the app crops the ends off or it letterboxes it into a thin sliver. The fix is a single extra step: place the strip on a correctly sized canvas before uploading.',
    keyTakeaways: [
      'Story canvas: 1080 × 1920. Feed portrait: 1080 × 1350. Square: 1080 × 1080.',
      'Never let Instagram crop a 1:3 strip — place it on a background instead.',
      'Keep the top 250 px and bottom 340 px of a Story clear of text and faces.',
      'Upload a PNG, not a screenshot, or you lose half the detail before Instagram compresses it.',
    ],
    sections: [
      {
        heading: 'The sizes',
        table: {
          head: ['Placement', 'Pixels', 'Aspect'],
          rows: [
            ['Story / Reel cover', '1080 × 1920', '9:16'],
            ['Feed portrait', '1080 × 1350', '4:5'],
            ['Feed square', '1080 × 1080', '1:1'],
            ['Carousel frame', '1080 × 1350', '4:5'],
          ],
        },
        paragraphs: [
          'These are the upload dimensions Instagram documents. Anything larger gets downscaled, anything smaller gets upscaled and softened.',
        ],
      },
      {
        heading: 'Placing a strip on a Story canvas',
        paragraphs: [
          'Create a 1080 × 1920 canvas filled with a colour pulled from the strip — the frame colour, or a neutral cream. Place the strip centred, occupying roughly 30 to 40 per cent of the width. That leaves the surrounding space for a caption and stops the strip from competing with Instagram’s own interface overlays.',
          'A strip at 600 × 1800 placed on a 1080 × 1920 canvas at 40 per cent width gives you 432 × 1296 pixels of strip — sharp on any phone screen, with room to breathe.',
        ],
        callout:
          'Instagram Stories cover the top 250 px with the profile row and the bottom 340 px with the reply bar on many devices. Keep anything important out of those bands.',
      },
      {
        heading: 'Feed posts: crop the strip or split it',
        paragraphs: [
          'Two approaches work. The first is the same canvas trick at 1080 × 1350 with the strip centred. The second is to split the strip into its component frames and post them as a carousel — each frame becomes a clean 4:5 image and the swipe tells the sequence.',
          'Splitting is better for engagement because each frame fills the screen, but it loses the strip as an object. Placing the whole strip on a background keeps the format intact and reads as a photobooth photo rather than four separate pictures.',
        ],
      },
      {
        heading: 'Stopping Instagram from destroying the quality',
        paragraphs: [
          'Instagram recompresses everything. What you can control is how much detail survives the first pass.',
        ],
        list: [
          'Upload PNG where the option exists; otherwise maximum-quality JPEG.',
          'Upload at exactly 1080 px on the long edge — bigger does not help and can hurt.',
          'Skip screenshots. A screenshot of a preview is a second-generation copy with soft edges.',
          'Add sharpening after resizing, not before.',
          'Avoid heavy grain filters on anything destined for the feed — the encoder turns grain into blocky noise.',
        ],
      },
      {
        heading: 'Captions and hashtags on the strip itself',
        paragraphs: [
          'Text baked into the image is permanent; text in the caption is searchable. Do both, but keep them different. Put the date, names or a two-word phrase on the strip, and put the searchable sentence — occasion, city, what you were doing — in the caption.',
          'For the feed, three to five relevant hashtags outperform a wall of thirty. For Stories, hashtag stickers are the only ones that affect discovery.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does my photo strip look tiny on Instagram?',
        a: 'Because Instagram fitted a 1:3 image into a 9:16 frame. Place the strip on a 1080 × 1920 canvas first and it will fill the intended space.',
      },
      {
        q: 'What size should a photo strip be for Instagram?',
        a: 'The strip itself can be any size; the canvas around it must be 1080 × 1920 for Stories, 1080 × 1350 for feed portrait, or 1080 × 1080 for square.',
      },
      {
        q: 'Should I post the strip or the individual photos?',
        a: 'The whole strip preserves the photobooth format. Individual frames as a carousel fill more of the screen and often get more engagement.',
      },
    ],
    related: ['photo-strip-sizes-and-dimensions', 'photo-strip-caption-ideas', 'what-to-do-with-photo-strips'],
  },
  {
    slug: 'vintage-film-look-guide',
    title: 'How to Get the Vintage Film Look Without a Film Camera | SnapGrid',
    description:
      'What actually makes a photo look like film — lifted blacks, halation, grain, split toning and softness — and how to build the look with photo booth filters.',
    h1: 'How to Get the Vintage Film Look',
    category: 'Guides',
    readingTime: 7,
    date: '2026-12-04',
    intro:
      'A sepia filter is not a film look. Real film has five separable characteristics, and knowing them is what lets you choose the right filter instead of stacking three and hoping. Here is what each one does and which photo booth filter approximates it.',
    keyTakeaways: [
      'Film is defined by lifted blacks, not by being brown.',
      'Warm highlights plus cool shadows (split toning) does more than any single colour filter.',
      'Grain should be fine and even; heavy grain turns into blocky noise after compression.',
      'Slight softness reads as film; heavy blur reads as a mistake.',
    ],
    sections: [
      {
        heading: 'The five parts of the look',
        list: [
          'Lifted blacks — the darkest point is dark grey, not black. This is the single biggest tell.',
          'Compressed highlights — bright areas roll off softly instead of clipping to white.',
          'Split toning — warm highlights, cool or green shadows.',
          'Grain — fine, even, monochrome, present in shadows more than highlights.',
          'Halation — a soft red-orange glow bleeding out of bright edges against dark backgrounds.',
        ],
        paragraphs: [
          'Most “vintage” presets do only the third. That is why they look like a colour wash rather than a photograph taken on film.',
        ],
      },
      {
        heading: 'Which SnapGrid filter gets closest',
        paragraphs: [
          'SnapGrid’s filters are built on CSS filter primitives, so they do colour and contrast rather than grain or halation. That covers parts one to three well, which is most of the effect.',
        ],
        table: {
          head: ['Look', 'Filter to use', 'Then adjust'],
          rows: [
            ['Warm 1970s print', 'Vintage', 'Pair with the framed layout and a cream frame colour'],
            ['Faded disposable camera', 'Fade', 'Raise frame colour to white; avoid extra brightness'],
            ['Cool expired film', 'Retro', 'Best on outdoor shots with visible sky'],
            ['Cinematic 35mm', 'Film', 'Use the cinematic layout for letterbox bars'],
            ['High-contrast monochrome', 'Noir', 'Works best with a hard side light'],
            ['Soft pastel film', 'Pastel', 'Best on light backgrounds; avoid on dark rooms'],
          ],
        },
      },
      {
        heading: 'Shoot for the look, not after it',
        paragraphs: [
          'Film looks are easier to reach from a slightly flat, slightly overexposed original. If your source is contrasty with crushed shadows, a fade filter cannot bring the detail back.',
          'Practical version: light the face evenly, avoid a background much brighter than the subject, and do not underexpose. A frame that looks a little boring straight out of camera is the ideal starting point.',
        ],
      },
      {
        heading: 'Grain: less than you think',
        paragraphs: [
          'Grain is the most overdone element. On a 600-pixel-wide strip, grain at the resolution that looks right on a 4000-pixel photo becomes visible clumps. If you add grain in an editor, apply it at final export size, and keep it subtle enough that you notice it only when you look for it.',
          'The same applies to vignetting. A vignette that reads as “moody” on a full-screen photo reads as “dark corners” on a strip.',
        ],
      },
      {
        heading: 'A recipe you can repeat',
        paragraphs: [
          'This is the combination that reads as film at strip size without looking like an Instagram preset from 2016.',
        ],
        list: [
          'Base: Film filter for contrast and mild desaturation.',
          'Frame: cream or off-white, not pure white — pure white fights the lifted blacks.',
          'Layout: three or four vertical frames with visible gutters.',
          'Caption: a small date in the bottom strip, no emoji.',
          'Export: PNG, then print at 300 DPI before adding any grain.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What makes a photo look like film?',
        a: 'Lifted blacks, soft highlight rolloff, split toning, fine grain and slight halation. Sepia alone is not a film look.',
      },
      {
        q: 'Which filter is best for a vintage look?',
        a: 'SnapGrid’s Vintage filter for warm prints, Retro for cool expired film, and Fade for the disposable-camera look.',
      },
      {
        q: 'Should I add grain to a photo strip?',
        a: 'Only lightly, and only at final export size. Grain applied at a larger size becomes clumpy blocks after the strip is scaled down.',
      },
    ],
    related: ['how-to-take-better-photo-booth-pictures', 'best-online-photo-booths-2026', 'photo-strip-sizes-and-dimensions'],
  },
  {
    slug: 'photo-strip-caption-ideas',
    title: '120 Photo Strip Caption Ideas for Every Mood | SnapGrid',
    description:
      'Captions for photo strips and Instagram posts, sorted by mood — short, funny, couples, friends, milestones and nostalgic — plus four rules for writing your own.',
    h1: '120 Photo Strip Caption Ideas',
    category: 'Ideas',
    readingTime: 6,
    date: '2026-12-04',
    intro:
      'A good strip caption is short enough to read at print size and specific enough that it could only belong to that photo. Generic captions age badly; a date, a place or an in-joke does not. Use these as starting points, then change one word so it fits your night.',
    keyTakeaways: [
      'Two to five words works better on a printed strip than a full sentence.',
      'Specific beats clever — a place name outlasts a pun.',
      'Save the longer caption for Instagram, not for the strip itself.',
      'Never caption all four frames; one caption at the bottom is enough.',
    ],
    sections: [
      {
        heading: 'Short and clean',
        list: [
          'Good night.', 'Same time next week.', 'No notes.', 'Worth it.', 'We tried.',
          'Documented.', 'For the record.', 'Proof of life.', 'Still here.', 'Again.',
          'Ordinary Tuesday.', 'Nothing happened.', 'Exactly this.', 'Keeping it.', 'Filed under: us.',
          'Low stakes, high value.', 'Unedited.', 'As is.', 'One more.', 'That’s the one.',
        ],
      },
      {
        heading: 'Funny',
        list: [
          'The lighting was a choice.', 'Nobody was ready.', 'Four attempts, one keeper.',
          'I blinked on purpose.', 'This is my good side.', 'We peaked in frame two.',
          'Certified unflattering.', 'Do not zoom in.', 'The camera added ten pounds of bad posture.',
          'Professional witnesses.', 'We were told to look natural.', 'Someone said “act normal”.',
          'Emotional support humans.', 'Group project, everyone showed up.', 'We have no idea either.',
          'Blurry but committed.', 'Held together by caffeine.', 'Technically a portrait.',
          'The countdown was too short.', 'A study in poor planning.',
        ],
      },
      {
        heading: 'Couples',
        list: [
          'My favourite person.', 'Two of us, as usual.', 'Same team.', 'Home is a person.',
          'Still choosing this.', 'Year one of many.', 'Better together, obviously.',
          'He asked, I said yes.', 'Long distance, short visit.', 'Our whole personality.',
          'Annoyingly happy.', 'Worth the drive.', 'You, me, and a countdown.',
          'Half of my camera roll.', 'Nothing to report, everything to keep.',
          'Small life, big feelings.', 'Us, on a Tuesday.', 'Kept this one.',
          'Partners in nothing in particular.', 'Three seconds, four frames, one person.',
        ],
      },
      {
        heading: 'Friends',
        list: [
          'The usual suspects.', 'Reunited, briefly.', 'No adults present.', 'All present and late.',
          'We clean up okay.', 'Same group, new year.', 'The reason I leave the house.',
          'Loud in every frame.', 'Assembled.', 'Full attendance.',
          'The group chat, in person.', 'Still can’t take a serious photo.', 'Ten years of this.',
          'Nobody organised this.', 'We will do it again in six months.',
          'Documented for the group chat.', 'Together by accident.', 'Best worst influences.',
          'Every single one of us.', 'Cohort.',
        ],
      },
      {
        heading: 'Milestones',
        list: [
          'Finally.', 'We made it.', 'Last day.', 'First day.', 'Done.',
          'Class of 2026.', 'Year one.', 'New chapter, same people.',
          'Off the market.', 'Officially official.', 'It happened.', 'Worth the wait.',
          'New city, same us.', 'One year in.', 'Closing this chapter.',
          'Moved in.', 'Started the thing.', 'It’s real now.',
          'Graduated, allegedly.', 'Cake was involved.',
        ],
      },
      {
        heading: 'Nostalgic',
        list: [
          'Remember this.', 'Keep this one.', 'The good years.', 'Before everything changed.',
          'Summer, once.', 'Wish we still lived here.', 'For future us.',
          'If you’re reading this in ten years.', 'We were happy here.',
          'Ordinary days worth keeping.', 'This is what it looked like.',
          'The last time we were all in one room.', 'Archived.',
          'A moment we didn’t know was one.', 'Still my favourite photo.',
          'Pinned.', 'Nothing special. Everything.',
          'Somewhere in the middle of it.', 'Proof we were here.',
          'Kept in a drawer, kept for good.',
        ],
      },
      {
        heading: 'Four rules for writing your own',
        list: [
          'Name the place or the date — specificity is what makes a caption last.',
          'Keep it under five words for print; a strip caption is read in one glance.',
          'Avoid the current meme unless the strip is for this week only.',
          'Write it before the countdown, so it matches the mood of the frames.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long should a photo strip caption be?',
        a: 'Two to five words. The bottom strip is small and a longer caption becomes unreadable in print.',
      },
      {
        q: 'Should I put a caption on every photo?',
        a: 'No. One caption at the bottom of the strip is the standard and keeps the frames clean.',
      },
      {
        q: 'What makes a good photo booth caption?',
        a: 'Specificity. A date, a place or a private joke will still make sense in five years; a generic compliment will not.',
      },
    ],
    related: ['photo-booth-pose-ideas', 'instagram-story-photo-strip-sizes', 'what-to-do-with-photo-strips'],
  },
  {
    slug: '4-cut-korean-photo-strip-guide',
    title: 'The Korean 4-Cut Photo Strip, Explained | SnapGrid',
    description:
      'What a Korean four-cut strip is, why the frames are so narrow, how life4cuts and Photoism booths work, and how to recreate the look in a browser.',
    h1: 'The Korean 4-Cut Photo Strip, Explained',
    category: 'Culture',
    readingTime: 6,
    date: '2026-12-04',
    intro:
      'The four-cut strip — 네컷, “ne-cut” — is the format that made photo booths a weekly habit in South Korea. It is not the same product as a Western event booth: the booths are small, unstaffed, cheap, and designed for a two-minute visit on the way home. The strip is the souvenir.',
    keyTakeaways: [
      'Four vertical frames, narrow gutter, wide bottom strip for a date or logo.',
      'The look is deliberately high-key: bright, low contrast, slightly cool.',
      'Decoration happens on a tablet after the shoot, not during it.',
      'The narrow 1.5 × 6 inch format is what makes the frames read as a sequence.',
    ],
    sections: [
      {
        heading: 'Why four frames',
        paragraphs: [
          'Four frames fill a strip without making each frame too small to read. Three feels unfinished, six turns each face into a thumbnail. Four also gives a natural sequence: the first is composed, the second is where people loosen up, the third is usually the best, and the fourth is the reaction.',
          'The countdown between frames is short — often five seconds in a real booth, three in a browser. That pacing is deliberate: there is no time to overthink, which is why the strips look relaxed.',
        ],
      },
      {
        heading: 'The life4cuts and Photoism style',
        paragraphs: [
          'Korean booth chains differ in decoration more than in capture. Life4cuts leans bright and pastel; Photoism leans cleaner and more neutral; both give you a tablet afterwards with stickers, frames, pen tools and a colour grade.',
          'The capture settings are consistent: a ring light directly in front, a camera at eye level, a plain backdrop, and a slight overexposure that flattens shadows. The result is a bright, low-contrast image that takes stickers well.',
        ],
      },
      {
        heading: 'Recreating it in a browser',
        paragraphs: [
          'You can get most of the way there with four decisions: layout, light, frame colour and decoration.',
        ],
        list: [
          'Layout: classic four-cut strip, vertical, with narrow gutters.',
          'Light: a window or lamp straight on, as even as you can make it.',
          'Frame colour: white, cream or a pale pastel — not black.',
          'Filter: keep it neutral or slightly bright; avoid heavy contrast.',
          'Decoration: small stickers near the edges, a date in the bottom strip.',
        ],
        callout:
          'The most common mistake is over-decorating. Korean strips usually have three or four small elements, not fifteen. Leave the faces clear.',
      },
      {
        heading: 'The bottom strip matters',
        paragraphs: [
          'That wide band at the bottom is not wasted space — it is where the date, the booth name, a short message or a hand-drawn doodle lives. It is also what makes a strip feel like an object rather than a collage. If you remove it, the format stops reading as a four-cut.',
        ],
      },
      {
        heading: 'Printing a Korean strip',
        paragraphs: [
          'The narrow format is 1.5 × 6 inches, or 38 × 152 mm. At 300 DPI that is 450 × 1800 pixels. On a home printer, three fit across a 4 × 6 sheet rotated sideways, or two with generous margins.',
          'Korean booths often print on sticker-backed paper. That is a hardware feature, not a design one — but if you want the same finish, adhesive photo paper is widely available and works in most inkjets.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is a 4-cut photo booth?',
        a: 'A booth that takes four consecutive photos and prints them as one vertical strip. The format is standard in South Korea, where it is called ne-cut.',
      },
      {
        q: 'Why are Korean photo strips so narrow?',
        a: 'The 1.5 × 6 inch format keeps four frames stacked without making each one too small, and it matches the paper rolls used in the booths.',
      },
      {
        q: 'Can I make a 4-cut strip without a booth?',
        a: 'Yes. Any browser photo booth with a four-frame vertical layout gets you the format; the look comes from even frontal light and light frame colours.',
      },
    ],
    related: ['photo-booth-pose-ideas', 'photo-strip-sizes-and-dimensions', 'best-online-photo-booths-2026'],
  },
  {
    slug: 'what-to-do-with-photo-strips',
    title: 'What to Do With Photo Strips: 25 Ideas That Hold Up | SnapGrid',
    description:
      'Twenty-five practical things to do with photo strips — displays, gifts, journals, keepsake boxes and digital habits — plus how to store them so they survive.',
    h1: 'What to Do With Photo Strips',
    category: 'Ideas',
    readingTime: 6,
    date: '2026-12-04',
    intro:
      'Photo strips accumulate faster than anyone plans for. The ones that survive are not the ones that were posted — they are the ones that were given away, stuck somewhere visible, or filed with a date. Here are twenty-five uses that actually happen, ordered by effort.',
    keyTakeaways: [
      'Write the date on the back before you file it — an undated strip becomes anonymous within a year.',
      'Give strips away; a strip in someone else’s wallet outlives one in your camera roll.',
      'Keep prints out of direct sun and away from PVC plastic.',
      'A dedicated box beats a drawer, and a labelled box beats both.',
    ],
    sections: [
      {
        heading: 'Zero effort',
        list: [
          'Write the date and the names on the back. Do this the same day.',
          'Tuck one into the frame of a mirror.',
          'Stick one to the fridge with a magnet.',
          'Put one in your phone case behind the phone.',
          'Clip one to a noticeboard with a bulldog clip.',
          'Leave one in a book as a bookmark.',
        ],
      },
      {
        heading: 'A little effort',
        list: [
          'Make a strip guest book for a party — guests shoot, sign the back, drop it in a box.',
          'Tape a row of strips along a shelf edge as a border.',
          'Build a small gallery wall of strips in identical frames.',
          'Use one as a gift tag on a wrapped present.',
          'Send one in a letter — physical mail makes it a keepsake.',
          'Slip a strip into a birthday card instead of a signature.',
          'Frame one per year and hang them in a column.',
          'Make a strip calendar: one per month, clipped to a wire.',
        ],
      },
      {
        heading: 'Projects',
        list: [
          'A journal page per occasion, strip taped in, one sentence written next to it.',
          'A keepsake box per year, strips face down with dates on the back.',
          'A photo strip wreath or garland for a birthday.',
          'A strip-covered notebook cover, sealed with clear book tape.',
          'A “one strip a month” album that becomes a decade-long record.',
          'A strip timeline on a pinboard, arranged chronologically.',
          'A leaving gift: a strip from every person in the group, mounted together.',
          'A wedding or reunion board with strips from each table.',
        ],
      },
      {
        heading: 'Digital habits',
        list: [
          'Keep the original PNG, not just the Instagram upload.',
          'Name files with the date first so they sort chronologically.',
          'Keep one folder per year; do not rely on an app to remember.',
          'Print one strip per year at minimum — digital files do not survive platform changes.',
        ],
      },
      {
        heading: 'Storing them so they last',
        paragraphs: [
          'Inkjet prints fade, and they fade fastest in sunlight and in contact with PVC — the plastic used in cheap photo albums and some sleeves. Keep strips out of direct sun, and use paper or polyester (Mylar) sleeves rather than PVC if you are filing them.',
          'Heat and humidity do the rest of the damage. A box in a cupboard beats a windowsill in every case.',
        ],
      },
      {
        heading: 'The one habit that matters',
        paragraphs: [
          'Date them. A box of undated strips is a box of anonymous photos within two years; a box of dated strips becomes a record you can actually navigate. It takes ten seconds per strip and it is the difference between a keepsake and clutter.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I store photo strips long term?',
        a: 'Face down in a labelled box, away from sunlight and heat, in paper or polyester sleeves. Avoid PVC plastic, which damages inkjet prints over time.',
      },
      {
        q: 'Do photo strips fade?',
        a: 'Inkjet prints fade, especially in direct sunlight. Keeping them in a box or frame away from a window adds years.',
      },
      {
        q: 'What is a photo strip guest book?',
        a: 'A box or album where event guests leave a strip with a handwritten note on the back, so the book becomes a record of who was there rather than just how it looked.',
      },
    ],
    related: ['how-to-print-photo-strips-at-home', 'photo-strip-caption-ideas', 'photo-strip-sizes-and-dimensions'],
  },
  {
    slug: 'photo-booth-lighting-guide',
    title: 'Photo Booth Lighting: Fix a Dark or Washed-Out Room | SnapGrid',
    description:
      'Why photo booth photos come out dark, shiny or orange, and the four lighting setups that fix each problem using lamps and windows you already have.',
    h1: 'Photo Booth Lighting: Fix a Dark or Washed-Out Room',
    category: 'Guides',
    readingTime: 7,
    date: '2026-12-04',
    intro:
      'Lighting is the difference between a strip you keep and one you delete. It is also the part most people never think about, because the camera is the only equipment they notice. This guide covers the four failure modes and what to do about each, using light you already own.',
    keyTakeaways: [
      'Overhead light is the enemy: it puts shadows in eye sockets and shine on foreheads.',
      'One soft source in front of the face beats four bright ones around the room.',
      'Mixed colour temperature (window plus bulb) is why half the frame looks orange.',
      'A white wall is a free reflector and usually the fastest fix.',
    ],
    sections: [
      {
        heading: 'Failure 1: dark face, bright background',
        paragraphs: [
          'The camera exposes for the average of the whole frame. If a window is behind you, that window is the brightest thing it sees, so it darkens everything else to compensate and your face goes to shadow.',
          'Fix: turn around. Put the window in front of you and the wall behind you. If you cannot move, close the curtain and light the face with a lamp instead. Never let the brightest object in the frame sit behind the subject.',
        ],
      },
      {
        heading: 'Failure 2: shiny forehead and nose',
        paragraphs: [
          'A bare bulb or a phone torch at close range creates a small, hard light source. Hard light produces a specular highlight — the shiny patch — and a sharp shadow under the nose and chin.',
          'Fix: make the source bigger relative to the face. Bounce the lamp off a white wall or ceiling, put a sheet of white paper in front of a desk lamp, or move the light further away and raise its power. Softness comes from apparent size, not from wattage.',
        ],
        list: [
          'Best: lamp aimed at a white wall, subject lit by the bounce.',
          'Good: a window with a sheer curtain.',
          'Workable: a ring light at arm’s length on low power.',
          'Avoid: phone torch, bare ceiling bulb, direct desk lamp at close range.',
        ],
      },
      {
        heading: 'Failure 3: half the frame is orange',
        paragraphs: [
          'Mixing a warm bulb with cool daylight gives two colour casts in one image, and the camera can only white-balance for one of them. The result looks like a mistake even when the exposure is correct.',
          'Fix: pick one source. Either close the curtain and use only the room light, or turn the room light off and use only the window. If you need both, put a warm-white bulb in the lamp so the two temperatures are closer.',
        ],
      },
      {
        heading: 'Failure 4: flat, lifeless, no shape',
        paragraphs: [
          'Lighting from directly in front with no falloff removes every shadow, and a face with no shadow has no shape. This is the opposite problem to hard light and it is just as unflattering.',
          'Fix: move the light 30 to 45 degrees to one side and slightly above eye level. You get a soft shadow on one side of the face, which reads as dimension, without the harshness of a hard source.',
        ],
        callout:
          'A quick test: hold your hand up and look at the shadow it casts on the wall. A sharp edge means hard light. A soft, gradual edge means the light is diffused enough for faces.',
      },
      {
        heading: 'The four setups, ranked',
        paragraphs: [
          'In order of quality per unit of effort, for a room with a camera, a wall and one lamp.',
        ],
        list: [
          'Window at 45 degrees, sheer curtain, white wall opposite as fill. Nothing to buy.',
          'One lamp bounced off the ceiling behind the camera. Even, soft, slightly flat.',
          'One lamp at 45 degrees through a white sheet or paper. More shape, more setup.',
          'Two lamps, one each side, both diffused. Even but flat — good for groups.',
        ],
      },
      {
        heading: 'Groups need wider, not brighter',
        paragraphs: [
          'When three or four people stand in a row, a single soft source lights the person nearest it and leaves the far end dark. Moving the light further back and raising it spreads the falloff across the group.',
          'The practical version: put the light behind the camera rather than to one side, and accept slightly flatter light in exchange for everyone being exposed the same. Flattering shape matters less in a group shot than nobody being in shadow.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why are my photo booth pictures so dark?',
        a: 'The bright thing is usually behind you, so the camera exposes for it and underexposes your face. Put the light in front of you and the plain wall behind you.',
      },
      {
        q: 'Is a ring light worth it?',
        a: 'For solo shots at arm’s length on low power, yes. At close range on full power it flattens the face and leaves a visible ring in both eyes.',
      },
      {
        q: 'How do I light a group of four?',
        a: 'One diffused source behind the camera rather than to the side. Even light matters more than shape when several faces are at different distances.',
      },
      {
        q: 'Can I fix bad lighting with a filter?',
        a: 'Only colour and contrast. A filter cannot recover detail the camera never captured, so fix the light first.',
      },
    ],
    related: ['how-to-take-better-photo-booth-pictures', 'vintage-film-look-guide', 'photo-booth-pose-ideas'],
  },
  {
    slug: 'browser-photo-booth-vs-app',
    title: 'Browser Photo Booth vs App: Which Should You Use? | SnapGrid',
    description:
      'A browser photo booth needs no install and no permissions beyond the camera; an app gets deeper hardware access. Compare setup, privacy and offline use.',
    h1: 'Browser Photo Booth vs App: An Honest Comparison',
    category: 'Comparison',
    readingTime: 6,
    date: '2026-12-04',
    intro:
      'Every photo booth decision comes down to one trade: a browser tab is instant and disposable, an app is installed and persistent. Which matters depends on whether you are shooting once at a party or building a habit. Here is the honest split.',
    keyTakeaways: [
      'Browser: no install, no update cycle, works on any device with a camera.',
      'App: better camera control, background capture, and offline by default.',
      'A browser booth cannot access the camera in most in-app browsers — open it in Safari or Chrome.',
      'For a one-off event, a browser booth removes the entire setup step.',
    ],
    sections: [
      {
        heading: 'Setup',
        paragraphs: [
          'A browser booth is a URL. There is nothing to install, no permissions beyond the camera prompt, and no account. That matters most at an event: guests will not install an app to take four photos, but they will tap a link.',
          'An app needs a store visit, an install, and often a sign-in before the first photo. In exchange it can request camera, microphone and photo library access once and keep it.',
        ],
      },
      {
        heading: 'Camera quality',
        paragraphs: [
          'Browsers get the same camera feed as apps through `getUserMedia`, but with less control: no manual exposure, no focus lock, no RAW. For a photo strip at 600 pixels wide, that difference is invisible.',
          'Where it shows up is low light. An app with manual exposure can hold a slower shutter; a browser hands the decision to the OS camera pipeline, which tends to raise ISO and add noise. The fix in a browser is more light, not a better app.',
        ],
      },
      {
        heading: 'Privacy',
        paragraphs: [
          'This is the browser booth’s strongest argument. A tab that processes photos in canvas and never makes a network request is auditable in the network panel — you can watch it not upload. An app’s data handling is opaque unless you read its privacy label and trust it.',
          'If you are shooting photos of other people at an event, "nothing leaves the device" is a much easier thing to promise from a browser tab than from an installed app with analytics.',
        ],
      },
      {
        heading: 'Offline use',
        paragraphs: [
          'An app works offline by default. A browser booth works offline only if it is a PWA that has cached itself, and only after the first successful load. SnapGrid registers a service worker, so it will open without a connection once visited — but the first load needs the network.',
          'For an event venue with bad wifi, load the booth once on each device before guests arrive. That converts a browser booth into an offline app for the rest of the night.',
        ],
      },
      {
        heading: 'Longevity',
        paragraphs: [
          'A URL keeps working as long as the site does. An app can be removed from the store, drop support for an OS version, or stop working after a phone update. For a tool you use twice a year, the browser wins on longevity almost every time.',
        ],
      },
      {
        heading: 'When an app is genuinely better',
        paragraphs: [
          'Be honest about the cases where the installed app wins.',
        ],
        list: [
          'You shoot hundreds of photos a week and need a repeatable workflow.',
          'You need manual exposure or focus control in a dark venue.',
          'You need to write directly to a photo library or a tethered printer.',
          'You need background capture while the screen is off.',
          'You are integrating with booth hardware — a DSLR, a ring flash, a dye-sub printer.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can a browser photo booth use my phone camera?',
        a: 'Yes, through the standard camera API — but only in a real browser. On iPhone you must open it in Safari, not inside Instagram or another app’s in-app browser.',
      },
      {
        q: 'Do browser photo booths upload my photos?',
        a: 'The well-built ones do not. You can verify by opening the network panel while taking a photo: if no request carries the image data, it stayed local.',
      },
      {
        q: 'Does a browser booth work offline?',
        a: 'Only if it is a PWA and has been loaded at least once. Load it before the event so the service worker caches it.',
      },
      {
        q: 'Which is better for a party?',
        a: 'A browser booth, because guests can join from their own phones with no install. Use an app only if you need hardware control or a tethered printer.',
      },
    ],
    related: ['best-online-photo-booths-2026', 'photo-booth-lighting-guide', 'how-to-take-better-photo-booth-pictures', 'photo-booth-on-your-phone'],
  },
  {
    slug: 'how-to-make-a-photo-booth-at-home',
    title: 'How to Make a Photo Booth at Home (Under an Hour) | SnapGrid',
    description:
      'Build a working photo booth at home with a phone, a wall, one lamp and a browser tab. A step-by-step setup that costs nothing and takes under an hour.',
    h1: 'How to Make a Photo Booth at Home',
    category: 'Guides',
    readingTime: 7,
    date: '2026-12-04',
    intro:
      'A photo booth is three things: a camera held still, light on a face, and a background that stays out of the way. You already own all three. The rest is arranging them so a guest can walk up, press one button and get a strip — which is the part most home setups get wrong.',
    keyTakeaways: [
      'A phone on a shelf at eye level beats a laptop on a table pointing up at chins.',
      'One lamp bounced off a wall is enough light; more lamps usually make it worse.',
      'Load the booth page before guests arrive so it works offline.',
      'Give people a single link or a single tab — not a choice of three apps.',
    ],
    sections: [
      {
        heading: 'What you actually need',
        paragraphs: [
          'The minimum is a camera, a stand, a light and a wall. Nothing on that list has to be bought for the purpose. A phone with a camera, a shelf or a stack of books, a floor lamp, and the plainest wall in the room will do.',
          'What makes it feel like a booth is consistency: the same distance, the same height, the same background for every guest. A phone propped on a shelf that nobody moves produces better strips than a tripod that gets knocked over between groups.',
        ],
        list: [
          'Camera: phone rear camera (better than the front one), or a laptop webcam if you have no phone stand.',
          'Stand: a shelf, a stack of books, or a tripod if you own one. It must not wobble.',
          'Light: one lamp you can point at a wall, plus a white wall to bounce off.',
          'Backdrop: a plain wall, a hung sheet, or a curtain. Nothing with text or a busy pattern.',
          'Booth: a browser tab running a photobooth site, opened full screen.',
        ],
      },
      {
        heading: 'Set the height before anything else',
        paragraphs: [
          'The most common home-booth mistake is camera height. A laptop on a table looks up at nostrils and chins; a phone on a low shelf looks up at the ceiling. Both are unflattering in a way no filter fixes.',
          'Put the lens at the eye level of the people who will use it. If the guest list includes children and adults, aim at adult chest height and accept that kids will look slightly up — that reads as intentional, while the reverse does not.',
        ],
        callout:
          'Test it with your own face before the event. Take one photo, look at it, and move the camera up or down by 10 cm until your eyes sit in the top third of the frame.',
      },
      {
        heading: 'Light it with one lamp, not four',
        paragraphs: [
          'Rooms at night have one bright ceiling light and a lot of shadow. Adding lamps usually adds more shadows rather than removing them, because each one throws its own direction.',
          'Point a single lamp at a white wall beside the camera and let the bounce light the face. That gives a large, soft source with one shadow direction. If the room has a window, use it instead and turn the ceiling light off — mixing daylight and a warm bulb is what makes half a face orange.',
        ],
      },
      {
        heading: 'Choose the backdrop, then stop decorating it',
        paragraphs: [
          'A backdrop only needs to be plain and slightly darker or lighter than the people in front of it. A white wall, a grey sheet, a curtain, or a length of fabric pinned to a picture rail all work.',
          'Resist the urge to add balloons and streamers behind the camera line. They compete with faces, date the photos, and make the frame busy at exactly the size a strip is printed. Put the decoration to the side of the booth instead, where it shows in the room but not in the shot.',
        ],
        list: [
          'Works: plain wall, hung sheet, curtain, plain wrapping paper taped flat.',
          'Works with care: brick and wood panelling, if the light is soft.',
          'Avoid: bookshelves, kitchen counters, doorways with people walking through.',
          'Avoid: anything with text, because text in a strip looks like a mistake.',
        ],
      },
      {
        heading: 'Make it one button for guests',
        paragraphs: [
          'A booth fails at the handover, not at the camera. If guests have to find the site, grant camera permission, choose a layout and work out the countdown, half of them will give up and use their own phone camera instead.',
          'Do the setup yourself: open the page, allow the camera, pick the layout and the filter, then leave it on the capture screen. The guest should only have to press Start. If your booth supports a layout URL, bookmark the exact configuration so a refresh returns to the same state.',
        ],
      },
      {
        heading: 'Plan the queue and the exit',
        paragraphs: [
          'People take longer than you expect, mostly because they want to review the strip. Two things keep the line moving: a visible countdown so nobody is surprised by the shutter, and a clear place to stand marked with tape on the floor.',
          'The exit matters too. Decide in advance how strips leave the booth — downloaded to the guest’s phone, printed on the spot, or collected in a shared folder. A booth that produces files nobody can find has not finished the job.',
        ],
      },
      {
        heading: 'The ten-minute checklist',
        paragraphs: [
          'Run this an hour before the first guest, then leave the setup alone.',
        ],
        list: [
          'Camera at eye level, framing checked with a real face.',
          'One light source, bounced, no mixed colour temperature.',
          'Backdrop plain, nothing behind the camera line that will move.',
          'Booth page loaded, camera permission granted, layout and filter pre-set.',
          'Screen brightness up, notifications off, charger plugged in.',
          'Test strip taken, downloaded, and looked at on a phone screen.',
          'Mark the standing spot with tape.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need a ring light to make a photo booth at home?',
        a: 'No. A single lamp bounced off a white wall gives softer light than a cheap ring light at close range. A ring light is convenient, not necessary.',
      },
      {
        q: 'Can I use a laptop instead of a phone?',
        a: 'Yes, if you can raise it to eye level. A laptop on a table looks up at the face, which is the main thing to avoid. Stack books under it until the camera is level with the eyes.',
      },
      {
        q: 'How do I stop guests from taking bad photos?',
        a: 'Pre-set everything and give them one button. Height, light, backdrop, layout and filter should all be decided before the first guest arrives.',
      },
      {
        q: 'What if the room is too dark?',
        a: 'Bounce one lamp off the wall nearest the camera rather than lighting the subject directly. If it is still dark, move the booth to a smaller room — less space means less light needed.',
      },
    ],
    related: ['photo-booth-lighting-guide', 'photo-booth-props-and-backdrop-ideas', 'how-to-take-better-photo-booth-pictures', 'virtual-photobooth-for-parties'],
  },
  {
    slug: 'photo-booth-props-and-backdrop-ideas',
    title: 'Props and Backdrop Ideas That Photograph Well | SnapGrid',
    description:
      'Which props and backdrops actually improve a photo strip, which ones ruin it, and how to build a cheap backdrop that stays flat and plain under any light.',
    h1: 'Photo Booth Props and Backdrop Ideas That Photograph Well',
    category: 'Ideas',
    readingTime: 6,
    date: '2026-12-04',
    intro:
      'Props are the fastest way to make a strip feel like an event, and the fastest way to ruin one. The difference is not the props themselves — it is whether they read at strip size. A prop that looks charming in the room can be an unreadable blob in a 2 × 6 inch print.',
    keyTakeaways: [
      'Props should be readable in silhouette at thumbnail size.',
      'Two or three props per group beats a table of twenty.',
      'A plain backdrop beats a decorated one; decorate beside the booth, not behind it.',
      'Hats and glasses change a face more than handheld signs do.',
    ],
    sections: [
      {
        heading: 'The test every prop has to pass',
        paragraphs: [
          'Squint at the prop from across the room. If you can still tell what it is, it will read in a strip. If it becomes a grey shape, it will not.',
          'That rules out small text, thin details and anything with fine pattern. It favours bold shapes: oversized glasses, a big bow, a hat with a clear outline, a chunky frame.',
        ],
        list: [
          'Reads at strip size: oversized glasses, hats, a bow tie, a paper frame, a large fake moustache.',
          'Marginal: small signs, thin wands, delicate jewellery, anything held at chest height.',
          'Fails: printed speech bubbles with small text, glitter that only sparkles in person, tiny props on sticks.',
        ],
      },
      {
        heading: 'Props that change the face win',
        paragraphs: [
          'The strongest props are worn, not held. A hat changes the silhouette of the head, glasses change where the eyes sit, and a scarf changes the neckline. All three are visible even when the photo is small.',
          'Handheld props sit in the middle of the frame and cover the torso, which is often the least interesting part of the photo. Use them as a second layer, not the main event.',
        ],
      },
      {
        heading: 'How many props to put out',
        paragraphs: [
          'Two or three per group is enough. Beyond that, people spend the countdown choosing instead of posing, and the strip catches them mid-decision.',
          'A workable split for a mixed group: one wearable (hat or glasses), one handheld (a frame or a sign), and one thing to hold between two people (a prop that requires cooperation). The third is what produces the natural poses.',
        ],
        callout:
          'If a prop needs explaining, it is the wrong prop. The best ones are understood in the half-second before the shutter.',
      },
      {
        heading: 'Backdrops: plain beats themed',
        paragraphs: [
          'A backdrop has one job: separate the people from the wall behind them. Pattern, text and decoration all work against that, because they compete with faces at a size where faces are small.',
          'The reliable options are a plain wall, a hung sheet, a curtain, or a roll of plain paper taped flat. Choose a tone that contrasts with skin and clothing — mid-grey, soft blue, warm cream — rather than pure white, which blows out under a lamp.',
        ],
        table: {
          head: ['Backdrop', 'Cost', 'Works when'],
          rows: [
            ['Plain painted wall', 'Free', 'The paint is matte and the tone is mid or light'],
            ['Hung bedsheet', 'Free', 'It is ironed or pulled taut; creases read as shadows'],
            ['Curtain', 'Free', 'It is a solid colour and does not let light through'],
            ['Roll of seamless paper', 'Low', 'You can tape it flat and keep it off the floor'],
            ['Printed backdrop', 'Medium', 'The print is large-scale and low-contrast'],
          ],
        },
      },
      {
        heading: 'Build a backdrop in ten minutes',
        paragraphs: [
          'Tape a sheet or a length of plain paper to the wall, starting above head height and running past the floor line if you can. The curve where wall meets floor is what makes a backdrop look intentional rather than improvised.',
          'If you cannot reach the floor, end the backdrop below hip height and frame the shot tighter. A backdrop that stops mid-torso looks like a mistake; a tighter crop hides it.',
        ],
      },
      {
        heading: 'Where the decoration should go',
        paragraphs: [
          'Put balloons, banners and streamers beside or in front of the booth, not behind the people. Guests see them when they walk up, the photos stay clean, and the decorations do not date the strip.',
          'The exception is a themed event where the backdrop is the point — a wedding with a flower wall, for example. In that case make the backdrop the only decoration in frame and remove everything else from behind the camera line.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What are the best photo booth props?',
        a: 'Wearable props with a clear silhouette: oversized glasses, hats, a bow tie, a large paper frame. They change the shape of the person, which stays readable when the strip is small.',
      },
      {
        q: 'Do I need a printed backdrop?',
        a: 'No. A plain wall or a hung sheet usually photographs better, because pattern and text compete with faces at strip size.',
      },
      {
        q: 'How many props should I provide?',
        a: 'Two or three per group. More than that and people spend the countdown choosing instead of posing.',
      },
      {
        q: 'Can I make a backdrop without a wall?',
        a: 'Yes — hang a sheet from a curtain rail, a door frame or two hooks, and pull it taut. Creases cast shadows, so tension matters more than the fabric.',
      },
    ],
    related: ['how-to-make-a-photo-booth-at-home', 'photo-booth-pose-ideas', 'photo-booth-lighting-guide', 'bachelorette-party-photo-booth-ideas'],
  },
  {
    slug: 'how-to-make-a-photo-collage',
    title: 'How to Make a Photo Collage That Looks Deliberate | SnapGrid',
    description:
      'Collage rules that separate a designed grid from a pile of photos: spacing, alignment, one focal image, colour consistency and the right export size.',
    h1: 'How to Make a Photo Collage That Looks Deliberate',
    category: 'Guides',
    readingTime: 6,
    date: '2026-12-04',
    intro:
      'A collage goes wrong in a predictable way: too many photos, uneven gaps, and no single image for the eye to land on. Fix those three and almost any set of photos looks designed. This guide covers the grid, the spacing and the export, in that order.',
    keyTakeaways: [
      'Three to nine photos is the useful range; more than nine becomes a contact sheet.',
      'Equal gutters matter more than equal photo sizes.',
      'One image should be the obvious focal point, even in an even grid.',
      'Export at 1200 × 1200 for feed posts and 300 DPI for print.',
    ],
    sections: [
      {
        heading: 'Pick a grid before you pick photos',
        paragraphs: [
          'Decide the shape first: 2 × 2 for four photos, 3 × 3 for a dump, 2 × 3 for six. Then choose photos that fit the slots, rather than choosing photos and forcing them into a grid afterwards.',
          'This order matters because a grid with one empty slot looks unfinished, and a grid with a cropped-out subject looks like an accident. Choosing the grid first tells you how many photos you need and roughly what shape each one should be.',
        ],
        list: [
          '2 × 2 — four photos, square output, best for a single moment told in four frames.',
          '3 × 3 — nine photos, square output, best for a trip or an event dump.',
          '2 × 3 or 3 × 2 — six photos, portrait or landscape, best for a mix of people and places.',
          '1 + 4 — one large image with four small ones, best when one photo is clearly the best.',
        ],
      },
      {
        heading: 'Spacing: the rule that makes it look designed',
        paragraphs: [
          'Gutters should be equal everywhere: between columns, between rows, and around the outside edge. Uneven spacing is the single strongest signal that a collage was assembled by hand without a grid.',
          'A practical ratio is a gutter of about 2 to 4 percent of the canvas width. On a 1200-pixel canvas that is 24 to 48 pixels. Smaller than that and the photos visually merge; larger and the collage looks like a scrapbook page.',
        ],
        callout:
          'Outer margins can be slightly wider than inner gutters — roughly double. That frames the whole collage and stops it looking like it is bleeding off the edge.',
      },
      {
        heading: 'Give the eye somewhere to land',
        paragraphs: [
          'An even grid of nine equally interesting photos has no entry point, so the eye wanders and the collage feels flat. Even in an even grid, one photo should be the strongest: the sharpest, the brightest, or the one with a face looking at the camera.',
          'If you cannot choose, place the strongest photo in the top-left for a feed post, because that is where most people start reading an image. For print, the centre is the natural focal point.',
        ],
      },
      {
        heading: 'Make the colour consistent',
        paragraphs: [
          'Photos from different days and devices rarely share a colour temperature. In a collage that mismatch is more obvious than in a single image, because the eye compares panels directly.',
          'Two fixes: apply the same filter to every photo, or pick photos that were taken in the same light. A single film look across a grid does more for coherence than any amount of arrangement.',
        ],
      },
      {
        heading: 'Export at the right size',
        paragraphs: [
          'For social, 1080 × 1080 is the minimum and 1200 × 1200 is comfortable. For print, work backwards from the paper: a 4 × 4 inch print at 300 DPI needs 1200 × 1200 pixels, which is the same file.',
          'Avoid exporting larger than you need and letting the platform downscale. Instagram re-compresses aggressively; a file at exactly 1080 or 1200 pixels wide survives better than a 4000-pixel file that gets crushed.',
        ],
        table: {
          head: ['Use', 'Canvas', 'Notes'],
          rows: [
            ['Instagram feed', '1080 × 1080', 'Square; no crop on upload'],
            ['Instagram portrait', '1080 × 1350', '4:5; more vertical room'],
            ['Story or Reel cover', '1080 × 1920', 'Keep the focal photo out of the top and bottom 250 px'],
            ['Print at 4 × 4 in', '1200 × 1200', '300 DPI'],
            ['Print at 6 × 6 in', '1800 × 1800', '300 DPI'],
          ],
        },
      },
      {
        heading: 'A checklist before you export',
        paragraphs: [
          'Run through this once; it catches almost every collage that looks off.',
        ],
        list: [
          'Every slot is filled — no placeholder gaps.',
          'Gutters are equal, and the outer margin is slightly wider.',
          'One photo is clearly the focal point.',
          'Every photo has the same filter or the same light.',
          'No faces are cropped at the chin or forehead.',
          'The export matches the destination size.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many photos should a collage have?',
        a: 'Three to nine. Fewer than three is not really a collage, and more than nine becomes a contact sheet where no single photo reads.',
      },
      {
        q: 'What size should a photo collage be?',
        a: '1080 × 1080 or 1200 × 1200 for Instagram, and 1200 × 1200 for a 4 × 4 inch print at 300 DPI.',
      },
      {
        q: 'Should collage photos be the same size?',
        a: 'Not necessarily — but the gaps between them should be identical. Equal spacing is what makes a mixed-size collage look intentional.',
      },
      {
        q: 'Can I make a collage from webcam photos?',
        a: 'Yes. Shoot the frames in the photobooth, then compose them into a 2 × 2 or 3 × 3 grid, or upload them to the Studio and pick a grid format.',
      },
    ],
    related: ['photo-strip-sizes-and-dimensions', 'instagram-story-photo-strip-sizes', 'how-to-print-photo-strips-at-home'],
  },
  {
    slug: 'virtual-photobooth-for-parties',
    title: 'Virtual Photobooth for Parties: How to Run One Free | SnapGrid',
    description:
      'Run a virtual photobooth at your party with no app and no downloads. Guests shoot strips on their own phones and nothing is uploaded anywhere.',
    h1: 'How to Run a Virtual Photobooth at a Party',
    category: 'Events',
    readingTime: 8,
    date: '2026-12-04',
    ctaHref: '/virtual-photobooth',
    ctaLabel: 'Open the virtual booth',
    intro:
      'A virtual photobooth is a photobooth that lives in a browser tab instead of a rented box. No app to install, no attendant, no upload step. You send one link, guests open it on the phone already in their pocket, and the strip is finished before they put the phone down. That is the whole product, and it is also the part most party guides overcomplicate.',
    keyTakeaways: [
      'A virtual booth is a web page, so the only requirement is a browser with camera permission.',
      'For guests in the room, one device on a stand is still the fastest setup.',
      'For guests elsewhere, each person shoots their own strip and sends the file back.',
      'Load the page before the party starts so a weak signal cannot stop the first guest.',
    ],
    sections: [
      {
        heading: 'Three things people mean by virtual photobooth',
        paragraphs: [
          'The phrase covers three different setups, and the right plan depends on which one you are actually hosting. Decide that before you send invitations, because the instructions you give guests change completely.',
          'The first is a browser booth at a real party: one laptop or tablet, guests walk up to it. The second is a remote party: guests are in different houses and each one shoots on their own device. The third is a hybrid, where a booth runs in the room and a link goes out to everyone who could not come.',
        ],
        table: {
          head: ['Setup', 'What guests do', 'What you need'],
          rows: [
            ['Browser booth in the room', 'Walk up to one device on a stand', 'A laptop or tablet, a stand, a charger'],
            ['Remote party', 'Open a link on their own phone', 'A shared link and a time window'],
            ['Hybrid', 'Some use the booth, some use the link', 'Both of the above, plus one place to collect strips'],
          ],
        },
      },
      {
        heading: 'The five minute setup',
        paragraphs: [
          'Open the booth page on the device that will run it, allow the camera when the browser asks, and take one test strip of yourself. If the test looks right, the setup is done. Everything after that is furniture.',
        ],
        list: [
          'Open /photobooth in Chrome, Safari or Edge. No account and no install.',
          'Allow camera access. The prompt only appears once per site.',
          'Pick a layout. Four-photo strips suit groups; duo suits couples; square suits single portraits.',
          'Take one test strip and check the light on a face, not on the wall.',
          'Set the device at eye level and plug it in. A tablet on a shelf beats a laptop on a coffee table.',
          'Turn on full screen so the browser toolbar is not the first thing a guest sees.',
        ],
        callout:
          'The test strip matters more than any other step. A booth that looks fine to you at a desk can still put a window behind the guest and turn every face into a silhouette.',
      },
      {
        heading: 'Running it for guests in the room',
        paragraphs: [
          'One device is easier than many. Guests queue for thirty seconds, the strip appears, and they photograph it with their own phone if they want a copy. If you would rather they use their own devices, put the link on a card next to the drinks and let them open it themselves.',
          'Do not make people choose between four apps or three links. One link, one layout, one button. Choice is what turns a thirty second interaction into a two minute one, and the queue is the only thing that ever goes wrong at a party booth.',
        ],
        list: [
          'Put the device where the light is, not where the traffic is.',
          'Print or write the link once, large, and tape it to the table.',
          'Leave the layout already selected so the first tap is the capture button.',
          'Keep a charger connected; a booth that dies at 11pm is worse than no booth.',
        ],
      },
      {
        heading: 'Running it for guests who are not in the room',
        paragraphs: [
          'A remote booth cannot capture several people at once, and pretending otherwise sets the wrong expectation. What it can do is give every guest the same frame, the same filters and the same strip size, so the results look like they came from one event instead of five different phones.',
          'Send the link with a deadline, not an open invitation. Ask each guest to make one strip and send back the PNG. Collect them in a shared album or a group chat, then show the best ones on a screen during the toast. The constraint is the point: one strip per person keeps the collection coherent.',
        ],
        callout:
          'Be explicit about the deadline in the message. A remote booth with no cutoff produces three strips in the first hour and nothing after, which is the same failure mode as a group chat photo album.',
      },
      {
        heading: 'What to do with the strips afterwards',
        paragraphs: [
          'A finished strip is a PNG at print resolution, so the useful options are printing, posting and collage. Print a set for the guest of honour, post one to a story in the 9:16 format, or combine several guests into a grid for a thank you card.',
          'If you are printing, test one strip on the actual printer first. Home printers crop a few millimetres at the edge, and a strip designed to the edge loses its border on the first try.',
        ],
        list: [
          'Print at 2 x 6 inches for a classic four-photo strip, or 4 x 6 for a two-column grid.',
          'Post to a story in the 9:16 format so the strip is not cropped by the app.',
          'Make a thank you collage from four to nine guest strips.',
        ],
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'Most virtual booth failures are not software failures. They are a device pointed at a window, a page loaded for the first time on venue wifi, or a guest who cannot find the camera permission setting.',
          'Fix all three before the first guest arrives: load the page once on the device that will run it, take the test strip, and write the link down somewhere physical. After that the booth is as reliable as the phone it runs on.',
        ],
        list: [
          'Loading the page for the first time in front of a queue.',
          'Relying on venue wifi for a page that could have been opened at home.',
          'Front camera in a dark room, which is grainier than the rear camera every time.',
          'Too many layout choices left to the guest.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a virtual photobooth really free?',
        a: 'Yes. The booth runs in the browser, the layouts and filters are included, and the download has no watermark. There is no account requirement and no per-strip charge.',
      },
      {
        q: 'Do guests need to install an app?',
        a: 'No. They open a link and allow camera access. On iPhone and Android they can also add the page to the home screen so it behaves like an app without going through a store.',
      },
      {
        q: 'Can two people in different houses take a strip together?',
        a: 'Not in one shared capture. Each guest shoots on their own device, and you combine the results afterwards into a collage or a side by side layout. Live remote capture needs a video call, which is a different tool.',
      },
      {
        q: 'Are the photos uploaded to a server?',
        a: 'No. Capture, filters and export happen in the browser, so the images stay on the device that took them. The only copy that travels is the one a guest chooses to send.',
      },
    ],
    related: ['bachelorette-party-photo-booth-ideas', 'how-to-make-a-photo-booth-at-home', 'photo-booth-on-your-phone'],
  },
  {
    slug: 'bachelorette-party-photo-booth-ideas',
    title: 'Bachelorette Party Photo Booth Ideas That Get Used | SnapGrid',
    description:
      'Bachelorette photo booth ideas for a rented house or a bar corner: props that photograph well, prompts, layouts and a timeline with no app needed.',
    h1: 'Bachelorette Party Photo Booth Ideas',
    category: 'Events',
    readingTime: 7,
    date: '2026-12-04',
    ctaHref: '/photobooth?layout=classic',
    ctaLabel: 'Open the photo booth',
    intro:
      'A bachelorette booth has two jobs: keep a group of dressed-up people entertained for ten minutes, and produce at least one photo everybody is happy to post. Most setups fail the second job because the props are funnier than the photos, or because the booth is in a dark corner of a bar with one overhead bulb.',
    keyTakeaways: [
      'Props that read at strip size are big, simple and held at chest height.',
      'One prompt list on the wall produces better photos than a box of novelty glasses.',
      'Warm light from one side beats a ring light aimed straight at the face.',
      'Ask before posting; a booth photo is still a photo of a person.',
    ],
    sections: [
      {
        heading: 'What makes a bachelorette booth different',
        paragraphs: [
          'Three constraints separate this from a birthday booth. Guests are usually dressed up, so they do not want to sit on the floor or lean against a wall. The venue is often small and badly lit. And the group is moving between locations, so the booth has to work in ten minute bursts rather than one long session.',
          'Plan for those three things and the rest is decoration. A booth that assumes a big bright room will disappoint in a rented apartment at 9pm.',
        ],
      },
      {
        heading: 'Props that survive a photo strip',
        paragraphs: [
          'A strip frame is small. Anything under the size of a hand disappears, and anything shiny reflects the flash back as a white blob. The props that work are the ones with a strong silhouette and one clear colour.',
          'Skip the plastic moustaches and tiny hats. A veil, a sash, a bouquet, a sign with two words on it, and a bottle of something will carry a whole night of photos.',
        ],
        list: [
          'Works: veil, sash, bouquet, large paper signs, balloons, a single chair as a prop.',
          'Works with care: confetti, if it is thrown after the shutter and not before.',
          'Avoid: tiny glasses, sequins near the face, anything that needs two hands to hold up.',
          'Avoid: props that only work in one photo, because the group will use them once and stop.',
        ],
      },
      {
        heading: 'Twelve prompts that get a real reaction',
        paragraphs: [
          'A prompt list does more work than a prop box because it gives people something to do with their hands and their faces. Write the list on a card next to the booth and change it halfway through the night.',
        ],
        list: [
          'The pose you would use for a album cover.',
          'Everybody look at the bride, not the camera.',
          'Recreate the first photo you ever took together.',
          'The face you make when someone says one more shot.',
          'Serious portrait, no smiling, take it very seriously.',
          'Huddle like the photo is going to be cropped to a square.',
          'One person is the photographer, everyone else is the subject.',
          'Your best impression of the bride at 8am.',
          'The group chat reaction, in person.',
          'Arms up, no explanation.',
          'Look surprised, as if the camera was not there.',
          'Final photo of the night, everybody in.',
        ],
      },
      {
        heading: 'Layout, filter and caption choices',
        paragraphs: [
          'Four-photo strips suit groups because everyone gets a frame and the strip reads as a sequence. Duo is better for the bride and one guest. Square is the safest for a single portrait that will be posted on its own.',
          'For filters, warm and slightly faded flatters a dim room. High-contrast black and white hides mixed lighting, which is what you get when a bar has one warm bulb and one cold fridge light. Avoid heavy grain if the room is already dark, because grain on top of noise looks like a bad phone photo rather than a film look.',
        ],
        table: {
          head: ['Moment', 'Layout', 'Why'],
          rows: [
            ['Getting ready', 'Square', 'One or two people, portrait framing'],
            ['First drinks', 'Strip of four', 'Group of three to five, sequence reads well'],
            ['Bride and one guest', 'Duo', 'Two frames, no wasted space'],
            ['End of the night', 'Strip of four', 'Everybody in, chaos is the point'],
          ],
        },
      },
      {
        heading: 'A timeline that fits the night',
        paragraphs: [
          'Set the booth up before anyone arrives. Testing it while guests watch is the fastest way to make it feel like a chore.',
          'Run it in three windows: getting ready, the first venue, and the last hour. Between windows the device goes in a bag. A booth left running all night collects fifty photos of the same three people and none of the bride.',
        ],
        list: [
          'One hour before: charge the device, take a test strip, write the link down.',
          'Getting ready: square layout, window light, no props yet.',
          'First venue: strip layout, props out, prompt list up.',
          'Last hour: everybody in, four frames, print one for the bride.',
        ],
      },
      {
        heading: 'Sharing without regret',
        paragraphs: [
          'A bachelorette strip often contains somebody mid-blink, somebody with a drink in hand, and somebody who does not want it on the internet. The polite default is to send the strip to the group and let each person post their own copy.',
          'If you are printing a set, print one extra for the bride and keep the rest in a envelope rather than handing them out at the table. Photos travel badly when they are wet from a glass.',
        ],
        callout:
          'Ask once, at the start, whether photos can be posted. One question saves an awkward conversation at brunch the next day.',
      },
    ],
    faqs: [
      {
        q: 'What props photograph best in a photo booth?',
        a: 'Large, simple shapes held at chest height: a veil, a sash, a bouquet, a two-word sign. Small shiny props disappear or reflect the light at strip size.',
      },
      {
        q: 'How do I keep bachelorette photos classy?',
        a: 'Use a prompt list instead of novelty props, keep the camera at eye level, and choose a warm filter. The photos that age badly are usually the ones taken from below with a flash.',
      },
      {
        q: 'What if the venue has no wifi?',
        a: 'Load the booth page before you leave the house. Once it is open, capture and export work without a connection, because the processing happens in the browser.',
      },
      {
        q: 'Which layout is best for a group of five?',
        a: 'A four-photo strip. Everyone gets a frame, and the sequence of four gives the group something to react to between shots.',
      },
    ],
    related: ['virtual-photobooth-for-parties', 'photo-booth-props-and-backdrop-ideas', 'photo-booth-pose-ideas'],
  },
  {
    slug: 'corporate-event-photo-booth-guide',
    title: 'Corporate Event Photo Booth: No-Download Setup Guide | SnapGrid',
    description:
      'Plan a corporate event photo booth with no app, no upload and no IT ticket: branding, consent rules, throughput and a setup that survives the venue.',
    h1: 'Corporate Event Photo Booth: A Practical Setup Guide',
    category: 'Events',
    readingTime: 9,
    date: '2026-12-04',
    ctaHref: '/photobooth?layout=framed',
    ctaLabel: 'Open the photo booth',
    intro:
      'A corporate booth is judged by three things nobody mentions in the brief: whether it needs IT approval, whether legal is comfortable with the data, and whether the queue blocks the bar. A browser booth solves the first two by doing all the work on the device, which leaves you to plan the third.',
    keyTakeaways: [
      'Local processing means no upload, no account and no data processor to review.',
      'Brand the photo with a printed backdrop and a caption; there is no logo upload in the booth.',
      'Plan for roughly twenty to thirty guests an hour, and treat that as an estimate, not a promise.',
      'One attendant and one sign do more for throughput than any setting.',
    ],
    sections: [
      {
        heading: 'Why local processing matters at a corporate event',
        paragraphs: [
          'Most photo booth tools upload every capture to a vendor server. That turns a fun extra into a data processing question: who holds the images, for how long, in which country, and under which agreement. The answer is usually fine, but getting it in writing takes weeks.',
          'A booth that processes in the browser has no upload step, so the images stay on the device you control. That does not remove every obligation, because publishing a photo of a colleague still needs their consent, but it removes the vendor review from the critical path.',
        ],
        callout:
          'Local processing is a data flow, not a legal opinion. If your organisation requires a privacy assessment, describe the flow accurately: capture and export happen on the device, and nothing is transmitted by the booth.',
      },
      {
        heading: 'Branding without custom code',
        paragraphs: [
          'The booth has no logo upload, so plan branding around what it does have: nine layouts, filters, stickers and a caption line. A caption with the event name and date is enough to make a strip feel official, and a printed backdrop carries the logo better than a small mark in the corner of a strip.',
          'The framed and cinematic layouts leave a border that reads as intentional branding rather than an empty margin. If the company colour is strong, use it on the backdrop and keep the strip neutral, otherwise the strip and the wall fight each other.',
        ],
        list: [
          'Backdrop: printed step-and-repeat or a plain wall in the brand colour.',
          'Caption: event name and date, short enough to read at strip size.',
          'Layout: framed or cinematic for a border that looks deliberate.',
          'Filter: keep it mild so skin tones survive a projector screen.',
        ],
      },
      {
        heading: 'Throughput, honestly estimated',
        paragraphs: [
          'A four-photo strip takes about a minute including the walk up, the pose and the download. That suggests a ceiling of around forty people an hour with no queue, and a realistic figure closer to twenty to thirty once people stop to look at the result.',
          'Treat those numbers as planning estimates, not benchmarks. The variables that move them most are the number of layouts on offer and whether an attendant is helping. Every extra choice adds seconds to every guest.',
        ],
        table: {
          head: ['Guests', 'Booth windows', 'Plan'],
          rows: [
            ['Up to 50', 'One two-hour window', 'One device, one attendant'],
            ['50 to 150', 'Two windows or two devices', 'One device per room, shared layout'],
            ['150 and up', 'Two devices minimum', 'Pre-set layout, no choices offered'],
          ],
        },
      },
      {
        heading: 'The setup that survives a venue',
        paragraphs: [
          'Venues give you a table in a corridor and a power socket that is already in use. Plan for that. A tablet on a stand, a long charging cable and a printed sign is a complete kit that fits in a tote bag.',
          'Test the page on the venue network if you can, but do not depend on it. Open the booth once before the event and leave the tab open; after that the only network need is the download, which is local.',
        ],
        list: [
          'Device: tablet or laptop, charged and plugged in.',
          'Stand: a tablet stand or a stack of books. Eye level, not table level.',
          'Sign: the link, one sentence of instructions, and where to send the strip.',
          'Backup: a phone with the same page open, in case the tablet misbehaves.',
        ],
      },
      {
        heading: 'Consent and sharing policy',
        paragraphs: [
          'Decide before the event whether strips can be posted publicly, shared internally, or only kept by the guest. Write the answer on the sign. A one-line policy prevents the two failure modes: a guest who did not expect to appear on the company account, and a comms team that cannot use any of the photos because nobody asked.',
          'If the event has an external photographer or a media policy, align the booth with it. The booth is a camera, and it should follow the same rules as every other camera in the room.',
        ],
      },
      {
        heading: 'Pre-event checklist',
        paragraphs: [
          'Run this the day before, not on the morning of the event. Every item on it is something that has ruined a corporate booth at least once.',
        ],
        list: [
          'Booth page loads and camera permission is granted on the event device.',
          'Test strip taken, printed if printing, checked on a phone screen.',
          'Caption text final, spelling checked by a second person.',
          'Sign printed with the link and the sharing policy.',
          'Device charged, cable packed, stand packed.',
          'One person named as the booth owner for the whole window.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a browser photo booth GDPR friendly?',
        a: 'It removes the upload, because capture and export happen on the device. You still need a lawful basis to publish a photo of a person, and you should still follow your organisation policy on cameras at events.',
      },
      {
        q: 'Can we add the company logo to the photo?',
        a: 'Not inside the booth, which has no logo upload. Put the logo on a printed backdrop, or use the caption line for the company or event name. Both read better at strip size than a small logo in a corner.',
      },
      {
        q: 'How many guests can one booth handle per hour?',
        a: 'Plan for twenty to thirty, based on about a minute per guest once queueing is included. That is an estimate rather than a measured benchmark, and it drops if guests are offered many layout choices.',
      },
      {
        q: 'Do we need wifi at the venue?',
        a: 'Only to open the page. Once it is loaded, capture, filters and export work without a connection because the processing is local.',
      },
    ],
    related: ['virtual-photobooth-for-parties', 'browser-photo-booth-vs-app', 'how-to-print-photo-strips-at-home'],
  },
  {
    slug: 'graduation-photo-booth-ideas',
    title: 'Graduation Photo Booth Ideas for Parties and Open Houses | SnapGrid',
    description:
      'Graduation photo booth ideas for open houses and parties: cap and gown shots, family groups, portrait layouts and captions that suit the day.',
    h1: 'Graduation Photo Booth Ideas',
    category: 'Events',
    readingTime: 7,
    date: '2026-12-04',
    ctaHref: '/graduation-photobooth',
    ctaLabel: 'Open the graduation booth',
    intro:
      'Graduation photos have a short window and a long guest list. The graduate is pulled in six directions, relatives want a photo with them, and the light in a garden at 4pm is either perfect or a hard shadow across half a face. A booth fixes the second problem by making the photo a thirty second stop instead of a five minute production.',
    keyTakeaways: [
      'Plan the four shots you actually want before the day, not during it.',
      'Portrait layouts suit gowns; strips suit groups of friends.',
      'Shade is better than direct sun, even if it looks darker to the eye.',
      'Print one framed copy for the graduate and let everyone else take a digital copy.',
    ],
    sections: [
      {
        heading: 'The four shots worth planning',
        paragraphs: [
          'Most graduation albums are the same photo taken with different combinations of relatives. Decide in advance which combinations matter and let the booth handle them in sequence, so nobody has to organise a group in the middle of the party.',
        ],
        list: [
          'Graduate alone, cap on, portrait framing.',
          'Graduate with parents or guardians.',
          'Graduate with the group of friends, strip layout.',
          'The cap toss, taken from low, with the whole group in frame.',
        ],
        callout:
          'For the cap toss, take the photo on the second throw. The first one is always out of frame and the third one has already lost interest.',
      },
      {
        heading: 'Portrait or strip',
        paragraphs: [
          'A gown is a vertical shape, so portrait framing flatters it. Square crops the shoulders and the hem at the same time. Strips are better for friends because the sequence gives everyone a turn in the front.',
          'If you are printing, a strip is cheaper per photo and easier to hand out. If you are framing one image for the graduate, take a single portrait in the square or polaroid layout instead.',
        ],
        table: {
          head: ['Shot', 'Layout', 'Note'],
          rows: [
            ['Graduate alone', 'Square or polaroid', 'Portrait crop, cap fully in frame'],
            ['With family', 'Strip of four', 'Two frames posed, two relaxed'],
            ['With friends', 'Strip of four', 'Sequence, everyone moves forward once'],
            ['Cap toss', 'Burst or square', 'Low angle, whole group, second throw'],
          ],
        },
      },
      {
        heading: 'Light in a garden and in a hall',
        paragraphs: [
          'Outdoors at midday, direct sun makes a hard shadow under the cap brim, which is exactly where the eyes are. Move the booth into open shade, under a tree or against a wall that is not in sun, and let the sky do the lighting. The photo will look darker on the screen and better on the print.',
          'Indoors, school halls usually have high ceilings and mixed lighting. Point the booth at a wall rather than into the room, so the background is one surface instead of a corridor of people. If the hall has stage lighting in one colour, use black and white and stop fighting it.',
        ],
        list: [
          'Outdoors: open shade, no dappled light through leaves.',
          'Indoors: one wall as background, no windows behind the subject.',
          'Avoid: flash straight on a cap, which reflects off the gown and flattens the face.',
        ],
      },
      {
        heading: 'Timing around the ceremony',
        paragraphs: [
          'The graduate is busiest in the first hour after the ceremony and least busy at the end. Set the booth up before guests arrive and take the formal family shots early, while the gown is still straight and the cap is still on.',
          'Leave the booth running through the whole open house for the casual photos. Friends will use it in the gaps, which is exactly when the best photos happen.',
        ],
        list: [
          'Before: set up, test, print one sample.',
          'First hour: formal family combinations.',
          'Middle: friends and casual groups.',
          'Last hour: cap toss and the group photo nobody planned.',
        ],
      },
      {
        heading: 'Captions and keepsakes',
        paragraphs: [
          'The caption line should carry the year and the school, not a long message. At strip size, four words is the maximum that stays readable, and the date is the part people forget.',
          'Print one copy for the graduate in a frame, and send the rest as files. Printed strips handed out at a party end up folded in a pocket before the cake is cut.',
        ],
        list: [
          'Caption: class year, school name, and nothing else.',
          'Print: one framed portrait, plus strips for grandparents.',
          'Share: a single folder link, not eleven separate messages.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the best layout for graduation photos?',
        a: 'Square or polaroid for a portrait of the graduate, and a four-photo strip for family and friends. The gown is a vertical shape, so portrait framing suits it better than a wide crop.',
      },
      {
        q: 'How do I photograph a cap toss?',
        a: 'Get low, keep the whole group in frame, and shoot on the second throw. The first throw is usually out of frame and the third has lost the group attention.',
      },
      {
        q: 'Can I print graduation photo strips at home?',
        a: 'Yes. Print at 2 x 6 inches for a four-photo strip and check one print before the event, because home printers crop a few millimetres at the edge.',
      },
      {
        q: 'What if the party is indoors in a dark hall?',
        a: 'Use one wall as a background, avoid windows behind the subject, and choose black and white if the room has coloured stage lighting. Mixed colour light is the hardest thing to correct later.',
      },
    ],
    related: ['photo-booth-pose-ideas', 'photo-strip-caption-ideas', 'how-to-print-photo-strips-at-home'],
  },
  {
    slug: 'photo-booth-on-your-phone',
    title: 'How to Use a Photo Booth on Your Phone (No App) | SnapGrid',
    description:
      'Use a browser photo booth on iPhone, Android or a laptop webcam: camera permissions, framing, battery, offline use and the settings that matter.',
    h1: 'How to Use a Photo Booth on Your Phone',
    category: 'Guides',
    readingTime: 7,
    date: '2026-12-04',
    intro:
      'A browser photo booth needs three things from a phone: camera permission, a page that stays awake, and enough light. Everything else, including the strip, the filters and the download, happens inside the tab. Here is the setup for each device, and the four settings that decide whether the result looks like a photo booth or a video call screenshot.',
    keyTakeaways: [
      'Allow camera access once; the browser remembers it per site.',
      'The rear camera is sharper than the front one, especially indoors.',
      'Add the page to the home screen to get a full screen, app-like launch.',
      'Once loaded, capture and export work without a connection.',
    ],
    sections: [
      {
        heading: 'What no app actually means',
        paragraphs: [
          'The booth is a web page that asks the browser for a camera stream, draws the frames on a canvas, and downloads the result. There is no install, no account and no upload. The practical consequence is that the phone browser is the app, so the browser version and its permission settings matter more than the phone model.',
          'It also means the booth works on anything with a modern browser: iPhone, Android, a laptop with a webcam, even a tablet that has not been updated in two years.',
        ],
      },
      {
        heading: 'iPhone and iPad',
        paragraphs: [
          'Open the booth in Safari, tap the camera area, and choose Allow when Safari asks for camera access. If the preview stays black, the permission was probably denied earlier: open Settings, find Safari, then Camera, and set it to Ask or Allow.',
          'Add the page to the home screen from the share menu to launch it full screen. That removes the toolbar and makes the booth feel like an app without going through the App Store.',
        ],
        list: [
          'Safari, not an in-app browser. Links opened inside Instagram or Messenger often cannot reach the camera.',
          'Allow camera access on the first prompt; a second prompt will not appear.',
          'Rear camera for sharpness, front camera only when the guest is alone and the light is good.',
          'Low Power Mode dims the screen and can interrupt a long session; plug in instead.',
        ],
      },
      {
        heading: 'Android',
        paragraphs: [
          'Chrome on Android asks for camera permission the first time the page requests it. If the preview is black, open the site settings from the padlock icon in the address bar and reset the camera permission, then reload.',
          'Battery saver on some Android builds throttles the camera preview. If the preview stutters, plug the phone in and turn battery saver off for the session.',
        ],
        list: [
          'Chrome or Edge; avoid browsers that block media capture.',
          'Check the padlock icon for a blocked camera permission.',
          'Turn off battery saver for the session.',
          'Use the rear camera and a stand; hand-held strips are rarely level.',
        ],
      },
      {
        heading: 'Laptop webcam',
        paragraphs: [
          'A laptop is the easiest device for a party booth because it is already on a stand and already plugged in. The webcam is usually worse than a phone camera, so light matters more: put a lamp behind the laptop pointing at the guest, not behind the guest pointing at the lens.',
          'Close other tabs that use the camera. A video call left open in another tab holds the camera and the booth will show a black preview.',
        ],
        table: {
          head: ['Device', 'Camera', 'Best for'],
          rows: [
            ['iPhone', 'Rear, 1x', 'Sharpest strips, portable booth'],
            ['Android', 'Rear, 1x', 'Same, if battery saver is off'],
            ['Laptop', 'Built-in webcam', 'Fixed booth, plugged in all night'],
            ['Tablet', 'Front or rear', 'Stand-mounted booth with a large preview'],
          ],
        },
      },
      {
        heading: 'Framing and light on a phone',
        paragraphs: [
          'Hold the phone at the eye level of the person being photographed, not at your own chest height. At a party, that usually means putting it on a shelf rather than holding it.',
          'Face a window or a lamp, never a window behind the subject. The phone camera exposes for the bright background and turns the face into a silhouette, and no filter recovers it.',
        ],
        list: [
          'Phone at eye level, on something stable.',
          'Light in front of the face, not behind it.',
          'One step back from the frame edge; phone lenses are wider than they look.',
          'Wipe the lens. It is the most common cause of a soft strip.',
        ],
      },
      {
        heading: 'Offline use and battery',
        paragraphs: [
          'Open the page before you leave the house. The booth loads once, then capture and export run locally, so a venue with no signal is not a problem as long as the tab stays open.',
          'A capture session uses the camera and the screen at the same time, which is the two most power-hungry parts of a phone. Plug in, and set the screen to stay awake if the device supports it.',
        ],
        callout:
          'If the page reloads, it needs a connection once to fetch the app shell again. Keep the tab open and the phone charged and neither problem appears.',
      },
    ],
    faqs: [
      {
        q: 'Does a browser photo booth work offline?',
        a: 'Yes, once the page has loaded. Capture, filters and export happen on the device, so no connection is needed after the first load.',
      },
      {
        q: 'Why is the camera preview black?',
        a: 'Usually a blocked camera permission, or another tab holding the camera. Check the site settings from the padlock icon, close video call tabs, then reload.',
      },
      {
        q: 'Front or rear camera?',
        a: 'Rear camera. It has a better sensor and less noise indoors, and it does not mirror the image. Use the front camera only for a single person in good light.',
      },
      {
        q: 'Are photos uploaded from my phone?',
        a: 'No. The booth processes the image in the browser and downloads the file to the device. Nothing is sent to a server.',
      },
    ],
    related: ['browser-photo-booth-vs-app', 'how-to-take-better-photo-booth-pictures', 'virtual-photobooth-for-parties'],
  },
];

export const blogCategories = Array.from(new Set(blogPosts.map((p) => p.category)));

export function getPost(slug) {
  return blogPosts.find((p) => p.slug === slug);
}

export function relatedPosts(slugs = []) {
  return slugs.map(getPost).filter(Boolean);
}
