import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;

    console.log(`Logging in as ${role}`);
    if (role === 'admin') navigate('/admin');
    else if (role === 'delivery') navigate('/partner-dashboard');
    else navigate('/');
  };

  return (
    <div className="login-bg" style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(120deg, #ff4d4f 0%, #ffb347 100%)",
      padding: "1rem",
      position: "relative",
      overflow: "hidden"
    }}>
      <style>
        {`
          .login-bg-3d {
            position: absolute;
            inset: 0;
            z-index: 0;
            overflow: hidden;
            pointer-events: none;
          }
          .food-float {
            position: absolute;
            opacity: 0.18;
            filter: drop-shadow(0 4px 16px #ff4d4f33);
            animation: float3d 7s infinite linear alternate, rotate3d 9s infinite linear alternate;
          }
          .food1 { left: 8%; top: 12%; width: 70px; animation-delay: 0s, 0s; }
          .food2 { right: 10%; top: 20%; width: 60px; animation-delay: 2s, 1s; }
          .food3 { left: 15%; bottom: 10%; width: 55px; animation-delay: 1s, 2s; }
          .food4 { right: 12%; bottom: 15%; width: 80px; animation-delay: 3s, 0.5s; }

          @keyframes float3d {
            0% { transform: translateY(0px) scale(1);}
            100% { transform: translateY(-40px) scale(1.1);}
          }
          @keyframes rotate3d {
            0% { transform: rotateZ(0deg);}
            100% { transform: rotateZ(18deg);}
          }

          .login-card {
            background: #fff;
            border-radius: 18px;
            box-shadow: 0 4px 32px 0 #ff4d4f22;
            max-width: 370px;
            width: 100%;
            padding: 2.2rem 2rem 1.5rem 2rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            animation: fadeInUp 0.8s cubic-bezier(.68,-0.55,.27,1.55);
            z-index: 2;
            position: relative;
          }
          .login-logo {
            width: 150px;
            height: 100px;
            margin-bottom: 1.2rem;
            object-fit: contain;
          }
          .login-title {
            color: #ff4d4f;
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
            letter-spacing: 1px;
            text-align: center;
          }
          .login-desc {
            color: #888;
            font-size: 1.05rem;
            margin-bottom: 1.7rem;
            text-align: center;
          }
          .login-form {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }
          .login-input, .login-select {
            padding: 0.85rem 1rem;
            border-radius: 7px;
            border: 1px solid #eee;
            font-size: 1rem;
            background: #fafafa;
            transition: border 0.2s;
          }
          .login-input:focus, .login-select:focus {
            border: 1.5px solid #ff4d4f;
            outline: none;
            background: #fff;
          }
          .login-btn {
            background: linear-gradient(90deg, #ff4d4f 60%, #ffb347 100%);
            color: #fff;
            border: none;
            padding: 0.85rem;
            border-radius: 7px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            margin-top: 0.3rem;
            box-shadow: 0 2px 10px #ff4d4f22;
            transition: background 0.2s, transform 0.2s;
          }
          .login-btn:hover {
            background: #ff4d4f;
            transform: translateY(-2px) scale(1.03);
          }
          .login-link {
            margin-top: 1.2rem;
            text-align: center;
            font-size: 1rem;
          }
          .login-link a {
            color: #ff4d4f;
            font-weight: 600;
            text-decoration: none;
            margin-left: 0.2rem;
          }
          .login-link a:hover {
            text-decoration: underline;
          }
          @media (max-width: 500px) {
            .login-card {
              padding: 1.3rem 0.7rem 1.1rem 0.7rem;
              max-width: 98vw;
            }
            .login-title {
              font-size: 1.4rem;
            }
            .food-float { width: 40px !important; }
          }
          @keyframes fadeInUp {
            0% { opacity: 0; transform: translateY(40px);}
            100% { opacity: 1; transform: translateY(0);}
          }
        `}
      </style>

       <div className="login-card">
        <img
          src="../images/thindi bell.jpg"
          alt="Thindi Bell Logo"
          className="login-logo"
        />
        <div className="login-title">Login</div>
        <div className="login-desc">
          Order your favourite food from top restaurants. Fast, fresh, and easy!
        </div>

        <form onSubmit={handleSubmit} className="login-form" noValidate>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="login-select"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="delivery">Delivery Partner</option>
          </select>

          <input
            type="email"
            className="login-input"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onBlur={validate}
          />
          {errors.email && <span style={{ color: '#ff4d4f', fontSize: '0.9rem' }}>{errors.email}</span>}

          <input
            type="password"
            className="login-input"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onBlur={validate}
          />
          {errors.password && <span style={{ color: '#ff4d4f', fontSize: '0.9rem' }}>{errors.password}</span>}

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="login-link">
          New to ThindiBell?
          <Link to="/signup">Register here</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;