import React, { use } from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate("/admin");
    }
  return (
    <div>
      <header>
        phần đầu
        <button onClick={handleClick}>Đăng nhập</button>
      </header>
      <main>
        nội dung
      </main>
      <footer>
        chân trang
      </footer>
    </div>
  )
}

export default Home
