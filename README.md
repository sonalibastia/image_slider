# Image Slider Project

## How to Run
1. Download the project folder.
2. Open a terminal in the project folder.
3. Run:
   npm install
   npm run dev
4. Open the local URL shown in the terminal.
5. Open `index.html` in your browser.
6. Use the ❮ and ❯ buttons to navigate images.
7. The slider automatically transitions every 5 seconds.

## Features
- Responsive design
- Smooth transitions
- Infinite loop navigation
- Auto slideshow
- Dots navigation for user feedback

all images are avialable in images folder inside the assets..


## Explanation on html part:-
.slider wraps everything.
Two buttons (prev and next) control navigation.
The img tag displays the current image.
Optional dot indicators for better UX.

## Explanation on js part:-
Starts at image 0.
Updates src dynamically on navigation.
Smooth fade-in effect with CSS opacity transition.
Auto slideshow every 5 seconds.
Responsive and touch-friendly