// firebase.js

import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyDbFkXHQkzXaxsk4DNok7U8xilQcXIfKw8",
    authDomain: "fir-project-7cbc5.firebaseapp.com",
    databaseURL: "https://fir-project-7cbc5-default-rtdb.firebaseio.com",
    projectId: "fir-project-7cbc5",
    storageBucket: "fir-project-7cbc5.firebasestorage.app",
    messagingSenderId: "936542953555",
    appId: "1:936542953555:web:c50f8f2f700293dcaca6a6"
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);