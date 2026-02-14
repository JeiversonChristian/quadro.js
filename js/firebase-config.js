// Importa as funções do Firebase via CDN (Web)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, set, onChildAdded, push, child, get } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

// Suas credenciais do projeto Quadro-js
const firebaseConfig = {
  apiKey: "AIzaSyAbsTcIDUSZES82K63mFur82fs0gXCUYnU",
  authDomain: "quadro-js.firebaseapp.com",
  // Este é o endereço direto do seu banco de dados:
  databaseURL: "https://quadro-js-default-rtdb.firebaseio.com",
  projectId: "quadro-js",
  storageBucket: "quadro-js.firebasestorage.app",
  messagingSenderId: "5079510692",
  appId: "1:5079510692:web:813beeceb661bc67164031"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Exporta as ferramentas para usarmos no quadro.js
export { database, ref, set, onChildAdded, push, child, get };