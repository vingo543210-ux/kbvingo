import admin from 'firebase-admin';

// Initialize Firebase Admin with your service account
// You'll need to add your service account key to .env or as a JSON file
const serviceAccount = {
    "type": "service_account",
    "project_id": "vingo-food-delivery",
    // Add other required fields from your Firebase service account
};

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
}

export default admin;