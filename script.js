// Placeholder for your Firebase configuration
// IMPORTANT: Replace with your actual Firebase project configuration.
// If you encounter 'Firebase: Error (auth/invalid-api-key).', 'Firebase: Error (auth/project-not-found).',
// or 'Firebase: Error (auth/unauthorized-domain).', ensure these values are correct from your Firebase project settings.
const firebaseConfig = {
    apiKey: "AIzaSyAVH91cjSoSAq-wYbCcexn8jZ_-C7r144k",
    authDomain: "for-you-allah.firebaseapp.com",
    projectId: "for-you-allah",
    storageBucket: "for-you-allah.firebasestorage.app",
    messagingSenderId: "1073915634646",
    appId: "1:1073915634646:web:5f1565f1aa893d6ca3ba77",
    measurementId: "G-07Q7R8LWDZ"
};

// Initialize Firebase
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    const db = firebase.firestore();
    const auth = firebase.auth(); // Initialize Auth service

    // IMPORTANT SECURITY NOTE:
    // For a production application, directly writing sensitive data (like pickupLocation)
    // or user-submitted content (like stories, donations) from the client-side without server-side validation
    // or strict Firebase Security Rules is a major security risk (e.g., fraud, spam, abuse).
    // Consider using Firebase Cloud Functions for backend validation, moderation, and secure data handling.
    // Ensure your Firebase Security Rules (in Firebase Console -> Firestore Database -> Rules) are configured
    // to restrict read/write access based on user authentication and roles (e.g., only authenticated users can write,
    // only admins can read pickup locations, etc.).
    // Example Rule for 'donations' collection:
    // match /donations/{document} {
    //   allow read: if request.auth != null; // Authenticated users can read
    //   allow write: if request.auth != null && request.resource.data.userId == request.auth.uid; // Only logged-in users can add/update their own donations
    // }

    // Firestore settings for newer SDKs (though compat SDK might handle this, good practice)
    db.settings({ timestampsInSnapshots: true });

    // Get references to elements
    const donationForm = document.getElementById('donationForm');
    const confirmationMessage = document.getElementById('confirmationMessage');
    const errorMessage = document.getElementById('errorMessage');
    const testimonialsContainer = document.getElementById('testimonialsContainer');

    // Elements for 