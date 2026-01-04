import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <img
        src="https://images.unsplash.com/photo-1517433456452-f9633a875f6f"
        alt="coding"
      />

      <h1>მოგესალმებით!</h1>
      <p>ასეთ პრიმიტიულ დიზაინს შემოგთავაზებთ</p>

      <button onClick={() => navigate("/users")}>
        Go to Users
      </button>
    </div>
  );
}

export default Home;
