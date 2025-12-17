import React from 'react';
import './index.css';
import FacebookEmojiCounter from './facebookemoji';
import ToggleMode from './ToggleModeComponent.jsx'

function App() {
  return (
    <React.Fragment>
      <FacebookEmojiCounter type="Like" />
      <FacebookEmojiCounter type="Love" />
      <FacebookEmojiCounter type="happy" />
      < ToggleMode/>
    </React.Fragment>
  );
}

export default App;