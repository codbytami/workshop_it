# Vlog IT 🎥🥕

Aplicație web realizată pentru proba tehnică a departamentului de IT, unde utilizatorii își pot face cont, pot posta propriile vloguri și pot da like-uri (morcovi) la postările altora.

---

## 🛠️ Ce tehnologii am folosit

* **Frontend:** React (Vite) și CSS custom (realizat după design-ul din Figma)
* **Backend:** Node.js, Express, JWT (pentru autentificare),  și `multer` (pentru încărcat fișiere video și poze)
* **Bază de date:** MongoDB Atlas & Mongoose
* **Design & Versioning:** Figma, Git & GitHub

---

## 🚀 Cum se descarcă și se rulează aplicația

Proiectul are două foldere principale (`backend` și `frontend`), care trebuie pornite în două terminale diferite.

### 1. Descarcă proiectul din GitHub
```bash
git clone [https://github.com/codbytami/workshop_it.git](https://github.com/codbytami/workshop_it.git)
cd workshop_it

//terminal 1
cd backend
npm install
node server.js

//terminal 2
cd frontend
npm install
npm run dev

Funcționalități principale

    Homepage & Navbar: Pagina principală cu logo-ul Vlog IT și ilustrațiile din Figma. Bara de sus își schimbă butoanele în funcție de starea utilizatorului (Search, Login, Register când nu ești logat vs. Search, Profil, Log out când ești conectat).

    Register & Login: Creare de cont cu verificarea parolelor, logare  și păstrarea sesiunii salvata.

    Protecția rutelor: Doar utilizatorii logați pot intra pe profil, pot posta sau pot șterge vloguri, iar un user normal își poate modifica/șterge doar propriile postări.

    Profil & My Vlogs: Pagină de profil cu datele contului și lista vlogurilor postate de utilizatorul respectiv.

    Adăugare Vlog: Formular în modal unde poți pune titlu, descriere, poți alege tag-uri existente sau poți crea unele noi.

    Like-uri cu morcovi (🥕): Sistem de like/unlike salvat în baza de date, care actualizează numărul de voturi imediat în pagină.

    Top Most Liked: Secțiune separată care afișează cele mai apreciate vloguri în ordinea numărului de like-uri.

    Căutare și filtrare după tag-uri : Poți căuta vloguri după titlu și le poți filtra selectând unul sau mai multe tag-uri în același timp, cu buton de resetare (Clear).

   // Cum am abordat proba

Am început cu backend-ul și baza de date: am creat modelele în MongoDB (User, Vlog, Tag), am conectat serverul și am făcut rutele pentru conturi, vloguri și tag-uri. După ce m-am asigurat că API-ul funcționează, am trecut la frontend în React: am făcut paginile, am exportat imaginile din Figma și am legat fiecare pagină de rutele din backend, apoi backend ul si frontend ul au fost incarcate pe rand in git.
Ce am învățat
    -cum sa folosesc tehnologii de back si front precum react,javascript,css,dar si mongodb si express
    -cum să transform un design din Figma într-o aplicație React împărțită pe componente și pagini
    -cum sa fac un frontend si un backend si sa le leg
    -cum să folosesc Git și GitHub mai organizat, cu structură de frontend și backend în același repository(inca nu stiu 100% comenzile,dar e ok)
    -cum sa lucrez pana la un termen limita,cam greu

Probleme întâmpinate și cum le-am rezolvat

    Exportarea in git si rezolvarea erorilor care imi tot apareau pe parcurs pe care de ce sa mint le am mai incarcat si in aplicatii de ai ca sa mi explice ce faceam gresit.
    Exportul din figma si pastrarea masurilor,pe care nici acum nu cred ca le am corect pe site asa cum scria acolo.
    Timpul a fost si el o problema,deoarece in toata periaoda de la primul workshop pana in data de 7 inclusiv,mai am un partial pe 9, am avut suficient de multe partiale,iar timpul nu mi a permis de multe ori sa ma ocup 100% de site,de aceea nu e perfect si nici nu stiuc e i as mai putea face.
    Salvare parolelor si treaba aia cu criptare + jason token,pe backend unde am cautat suficiente informatii pe internet.
    Overall a fost interesant,dar si dificil,avand mici interactiuni in trecut cu tipul asta de programare,cea web.
