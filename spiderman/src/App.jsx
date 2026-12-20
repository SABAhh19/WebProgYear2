import "./App.css";
import Spoiler from "./components/Spoiler.jsx";

// რატომღაც არ მუშაობს Spoiler.jsx. იპოვეთ შეცდომა და გაასწორეთ useState-ს გამოყენებით.
// საბოლოო შედეგი: ღილაკზე ხელის დაჭერით უნდა გამოვლინდეს spiderman ვინაობა ტექსტით და სურათით.
// კარგად დააკვირდით კოდის და გაასწორეთ შეცდომა.
// ვმუშობთ Spoiler.jsx ფაილში.
// დაიწყეთ ტექსტის გამოტანით ჯერ, შემდეგ გააკეთეთ სურათი.

function App() {
  return (
    <main className="app">
      <h1 className="title">Who is Spiderman?</h1>
      <Spoiler />
    </main>
  );
}

export default App;
