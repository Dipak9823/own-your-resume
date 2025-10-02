import React from 'react';
import logo from './logo.svg';
import './App.css';
import { AuthInputField } from './common/authInputField';
import { Login } from './pages/login';
import { Registration } from './pages/registration';
import BasicTemplate from './template/basic';
import Editor from './pages/editor';

function App() {
  return (
    <div className="App">
       {/* <Login /> */}
       {/* <Registration /> */}
       {/* <BasicTemplate /> */}
       <Editor />
    </div>
  );
}

export default App;
