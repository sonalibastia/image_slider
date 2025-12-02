// Array of image paths
const images = [
  "../src/assets/images/image1.avif",
  "../src/assets/images/image2.avif",
  "../src/assets/images/image3.avif",
  "../src/assets/images/image4.avif",
  "../src/assets/images/krishn1.avif",
  "../src/assets/images/image6.avif"
  
];

let currentIndex = 0;
const sliderImage = document.getElementById("slider-image");
const dotsContainer = document.getElementById("dots-container");

// Create dot indicators dynamically
images.forEach((_, index) => {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  if (index === 0) dot.classList.add("active");
  dot.addEventListener("click", () => showImage(index));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Function to show image based on index
function showImage(index) {
  currentIndex = index;
  sliderImage.style.opacity = 0;
  setTimeout(() => {
    sliderImage.src = images[currentIndex];
    sliderImage.style.opacity = 1;
  }, 300);

  updateDots();
}

// Next/Previous Navigation
document.getElementById("next").addEventListener("click", nextImage);
document.getElementById("prev").addEventListener("click", prevImage);

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}

// Update dots for active image
function updateDots() {
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}

// Auto Slideshow 
setInterval(nextImage, 5000); // Change every 5 seconds
