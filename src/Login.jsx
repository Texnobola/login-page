import React, { useEffect } from 'react';
import { Button, Checkbox, Form, Input, Card, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import './App.css';

const STORAGE_KEYS = {
  isLoggedIn: 'isLoggedIn',
  username: 'username',
  rememberMe: 'rememberMe',
};

const MESSAGES = {
  success: 'Login successful!',
  error: 'Please fill in all required fields!',
  usernameRequired: 'Please input your username!',
  passwordRequired: 'Please input your password!',
};

const ROUTES = {
  home: '/home',
};

const REDIRECT_DELAY_MS = 1000;

const containerStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
};

const cardStyle = {
  width: 400,
  boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
};

const titleStyle = {
  textAlign: 'center',
  marginBottom: '30px',
  color: '#333',
};

const Login = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  useEffect(() => {
    const isUserLoggedIn = localStorage.getItem(STORAGE_KEYS.isLoggedIn);
    if (isUserLoggedIn) {
      navigate(ROUTES.home);
    }
  }, [navigate]);

  const handleLoginSuccess = (formValues) => {
    localStorage.setItem(STORAGE_KEYS.isLoggedIn, 'true');
    localStorage.setItem(STORAGE_KEYS.username, formValues.username);
    localStorage.setItem(STORAGE_KEYS.rememberMe, formValues.remember);

    message.success(MESSAGES.success);

    setTimeout(() => {
      navigate(ROUTES.home);
    }, REDIRECT_DELAY_MS);
  };

  const handleLoginFailure = () => {
    message.error(MESSAGES.error);
  };

  return (
    <div style={containerStyle}>
      <Card style={cardStyle}>
        <h2 style={titleStyle}>Login</h2>

        <Form
          form={form}
          name="basic"
          labelCol={{ span: 24 }}
          wrapperCol={{ span: 24 }}
          initialValues={{ remember: true }}
          onFinish={handleLoginSuccess}
          onFinishFailed={handleLoginFailure}
          autoComplete="off"
        >
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: MESSAGES.usernameRequired }]}
          >
            <Input placeholder="Enter your username" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: MESSAGES.passwordRequired }]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          <Form.Item name="remember" valuePropName="checked">
            <Checkbox>Remember me</Checkbox>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              Login
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
