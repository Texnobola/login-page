import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { LogoutOutlined } from '@ant-design/icons';

const STORAGE_KEYS = {
  username: 'username',
  isLoggedIn: 'isLoggedIn',
};

const ROUTES = {
  login: '/login',
};

const MESSAGES = {
  greeting: (username) => `Ro'yxatdan o'tganing bilan tabriklayman, ${username}!`,
  subtitle: 'Endi yo\'qol',
};

const containerStyle = {
  padding: '40px',
  textAlign: 'center',
};

const Home = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem(STORAGE_KEYS.username);

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.username);
    localStorage.removeItem(STORAGE_KEYS.isLoggedIn);
    navigate(ROUTES.login);
  };

  return (
    <div style={containerStyle}>
      <h1>{MESSAGES.greeting(username)}</h1>
      <p>{MESSAGES.subtitle}</p>
      <Button 
        type="primary" 
        danger 
        icon={<LogoutOutlined />}
        onClick={handleLogout}
        size="large"
      >
        Logout
      </Button>
    </div>
  );
};

export default Home;
